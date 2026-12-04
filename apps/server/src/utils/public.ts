interface UserRecord {
  id: string;
  email: string;
  name: string | null;
  avatarUrl: string | null;
  passwordHash: string;
  createdAt: Date;
}

interface PublicUser {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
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
    name: user.name,
    avatar_url: user.avatarUrl,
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
