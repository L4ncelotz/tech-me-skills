export interface DbClient {
  query<T = Record<string, unknown>>(sql: string, params?: unknown[]): Promise<{ rows: T[] }>;
}

export const pool: DbClient = {
  async query<T = Record<string, unknown>>(_sql: string, _params?: unknown[]) {
    return { rows: [] as T[] };
  },
};

export async function withTransaction<T>(fn: (tx: DbClient) => Promise<T>): Promise<T> {
  await pool.query("BEGIN");
  try {
    const result = await fn(pool);
    await pool.query("COMMIT");
    return result;
  } catch (error) {
    await pool.query("ROLLBACK");
    throw error;
  }
}
