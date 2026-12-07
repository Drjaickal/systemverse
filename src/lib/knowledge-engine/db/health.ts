import { knowledgePool } from "./client";

export interface DatabaseHealth {
    status: "healthy" | "unhealthy";
    database: string | null;
    postgresVersion: string | null;
    pgvectorVersion: string | null;
    checkedAt: string;
}

export async function checkDatabaseHealth(): Promise<DatabaseHealth> {
    try {
        const result = await knowledgePool.query<{
            database: string;
            postgres_version: string;
            pgvector_version: string | null;
        }>(`
            SELECT
                current_database() AS database,
                version() AS postgres_version,
                (
                    SELECT extversion
                    FROM pg_extension
                    WHERE extname = 'vector'
                ) AS pgvector_version
        `);

        const row = result.rows[0];

        if (!row || !row.pgvector_version) {
            throw new Error("PostgreSQL or pgvector is unavailable.");
        }

        return {
            status: "healthy",
            database: row.database,
            postgresVersion: row.postgres_version,
            pgvectorVersion: row.pgvector_version,
            checkedAt: new Date().toISOString(),
        };
    } catch {
        return {
            status: "unhealthy",
            database: null,
            postgresVersion: null,
            pgvectorVersion: null,
            checkedAt: new Date().toISOString(),
        };
    }
}
