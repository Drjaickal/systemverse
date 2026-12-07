import { Pool } from "pg";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL environment variable is missing.");
}

const globalForPostgres = globalThis as unknown as {
    knowledgePool?: Pool;
};

export const knowledgePool =
    globalForPostgres.knowledgePool ??
    new Pool({
        connectionString,
        max: 5,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
    });

if (process.env.NODE_ENV !== "production") {
    globalForPostgres.knowledgePool = knowledgePool;
}
