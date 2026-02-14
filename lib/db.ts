export interface PersistenceAdapter {
  enabled: boolean;
  provider: "postgres" | "memory";
}

export const dbAdapter: PersistenceAdapter = {
  enabled: Boolean(process.env.POSTGRES_URL),
  provider: process.env.POSTGRES_URL ? "postgres" : "memory"
};

// Hook this adapter into postgres/supabase client in production.
