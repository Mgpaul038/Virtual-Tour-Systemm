import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { tourVisits } from "../../db/schema.js";
import { desc, eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);

  if (req.method === "POST") {
    const { userId, locationId } = await req.json();
    if (!userId || !locationId) {
      return Response.json(
        { error: "userId and locationId are required" },
        { status: 400 }
      );
    }
    const [visit] = await db
      .insert(tourVisits)
      .values({ userId, locationId })
      .returning();
    return Response.json(visit, { status: 201 });
  }

  if (req.method === "GET") {
    const userId = url.searchParams.get("userId");
    if (!userId) {
      return Response.json({ error: "userId query param required" }, { status: 400 });
    }
    const visits = await db
      .select()
      .from(tourVisits)
      .where(eq(tourVisits.userId, parseInt(userId, 10)))
      .orderBy(desc(tourVisits.visitedAt));
    return Response.json(visits);
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: "/api/visits",
};
