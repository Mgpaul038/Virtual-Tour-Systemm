import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { tourLocations } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);
  // Extract optional :id segment from /api/locations/:id
  const id = url.pathname.replace(/^\/api\/locations\/?/, "") || null;

  if (id) {
    // Single location routes
    if (req.method === "GET") {
      const [loc] = await db
        .select()
        .from(tourLocations)
        .where(eq(tourLocations.id, id));
      if (!loc) return new Response("Not found", { status: 404 });
      return Response.json(loc);
    }

    if (req.method === "PUT") {
      const body = await req.json();
      const [updated] = await db
        .update(tourLocations)
        .set({ ...body, updatedAt: new Date() })
        .where(eq(tourLocations.id, id))
        .returning();
      if (!updated) return new Response("Not found", { status: 404 });
      return Response.json(updated);
    }

    if (req.method === "DELETE") {
      await db.delete(tourLocations).where(eq(tourLocations.id, id));
      return new Response(null, { status: 204 });
    }
  } else {
    // Collection routes
    if (req.method === "GET") {
      const all = await db
        .select()
        .from(tourLocations)
        .orderBy(tourLocations.sortOrder);
      return Response.json(all);
    }

    if (req.method === "POST") {
      const body = await req.json();
      const [loc] = await db.insert(tourLocations).values(body).returning();
      return Response.json(loc, { status: 201 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/locations", "/api/locations/:id"],
};
