export type Statusi = "pending" | "accepted" | "rejected";

export const statuset: Record<Statusi, string> = {
  pending: "Në pritje",
  accepted: "E pranuar",
  rejected: "E refuzuar",
};

export type Gjendja = {
  vende: number;
  pronar: boolean;
  udhetar: boolean;
  kerkesat: { id: string; status: Statusi; emri: string }[];
};

export type Njoftimi = {
  id: string;
  kerkesa_id: string;
  trip_id: string;
  status: "accepted" | "rejected";
  read_at: string | null;
};
