CREATE TABLE IF NOT EXISTS preferimet (
  user_id text NOT NULL REFERENCES profilet(github_id),
  trip_id text NOT NULL REFERENCES udhetimet(id),
  PRIMARY KEY (user_id, trip_id)
);
