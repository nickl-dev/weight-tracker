interface UserRecord {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: Date;
}

interface PublicUser {
  id: string;
  email: string;
  created_at: Date | string;
}

interface EntryRecord {
  id: string;
  userId: string;
  date: Date | string;
  weightKg: number | string;
  createdAt: Date | string;
}

interface PublicEntry {
  id: string;
  date: Date | string;
  weight_kg: number | string;
}

export function toPublicUser(user: UserRecord): PublicUser {
  return {
    id: user.id,
    email: user.email,
    created_at: user.createdAt
  };
}

export function toPublicEntry(entry: EntryRecord): PublicEntry {
  return {
    id: entry.id,
    date: entry.date,
    weight_kg: entry.weightKg
  };
}
