CREATE TABLE IF NOT EXISTS kerkesat (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  trip_id text NOT NULL REFERENCES udhetimet(id),
  udhetar_id text NOT NULL REFERENCES profilet(github_id),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'rejected')),
  UNIQUE (trip_id, udhetar_id)
);

CREATE TABLE IF NOT EXISTS njoftimet (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  kerkesa_id bigint NOT NULL UNIQUE REFERENCES kerkesat(id) ON DELETE CASCADE,
  recipient_id text NOT NULL REFERENCES profilet(github_id),
  created_at timestamptz NOT NULL DEFAULT now(),
  read_at timestamptz
);

CREATE INDEX IF NOT EXISTS njoftimet_marresi ON njoftimet (recipient_id, id DESC);

CREATE OR REPLACE FUNCTION pergjigju_kerkeses(
  p_trip text, p_id bigint, p_actor text, p_status text
) RETURNS integer LANGUAGE plpgsql AS $$
DECLARE
  udhetimi udhetimet%ROWTYPE;
  kerkesa kerkesat%ROWTYPE;
BEGIN
  IF p_status IS NULL OR p_status NOT IN ('accepted', 'rejected') THEN
    RETURN 400;
  END IF;

  -- Të gjitha pranimet për të njëjtin udhëtim presin këtë bllokim.
  SELECT * INTO udhetimi FROM udhetimet WHERE id = p_trip FOR UPDATE;
  IF NOT FOUND THEN RETURN 404; END IF;
  IF udhetimi.shofer_id IS DISTINCT FROM p_actor OR NOT EXISTS (
    SELECT 1 FROM profilet WHERE github_id = p_actor AND roli = 'shofer'
  ) THEN
    RETURN 403;
  END IF;

  SELECT * INTO kerkesa FROM kerkesat WHERE id = p_id AND trip_id = p_trip FOR UPDATE;
  IF NOT FOUND THEN RETURN 404; END IF;
  IF kerkesa.status = p_status THEN RETURN 200; END IF;
  IF kerkesa.status <> 'pending' THEN RETURN 409; END IF;

  IF p_status = 'accepted' THEN
    UPDATE udhetimet SET vende = vende - 1 WHERE id = p_trip AND vende > 0;
    IF NOT FOUND THEN RETURN 409; END IF;
  END IF;

  UPDATE kerkesat SET status = p_status WHERE id = p_id;
  INSERT INTO njoftimet (kerkesa_id, recipient_id) VALUES (p_id, kerkesa.udhetar_id);
  RETURN 200;
END;
$$;
