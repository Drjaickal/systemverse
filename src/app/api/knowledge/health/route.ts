
import { NextResponse } from "next/server";
import { checkDatabaseHealth } from "@/lib/knowledge-engine/db/health";

export async function GET() {
    const health = await checkDatabaseHealth();

    return NextResponse.json(
        {
            service: "systemverse-knowledge-engine",
            status: health.status,
            checkedAt: health.checkedAt,
        },
        {
            status: health.status === "healthy" ? 200 : 503,
            headers: {
                "Cache-Control": "no-store",
            },
        }
    );
}
