import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { feedback } from "../../db/schema.js";
import { desc, eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);
  const idStr = url.pathname.replace(/^\/api\/feedback\/?/, "") || null;
  const id = idStr ? parseInt(idStr, 10) : null;

  if (id) {
    if (req.method === "GET") {
      const [entry] = await db
        .select()
        .from(feedback)
        .where(eq(feedback.id, id));
      if (!entry) return new Response("Not found", { status: 404 });
      return Response.json(entry);
    }

    if (req.method === "DELETE") {
      await db.delete(feedback).where(eq(feedback.id, id));
      return new Response(null, { status: 204 });
    }
  } else {
    if (req.method === "GET") {
      const locationId = url.searchParams.get("locationId");
      let query = db.select().from(feedback).orderBy(desc(feedback.createdAt));
      if (locationId) {
        query = db
          .select()
          .from(feedback)
          .where(eq(feedback.locationId, locationId))
          .orderBy(desc(feedback.createdAt));
      }
      const all = await query;
      return Response.json(all);
    }

    if (req.method === "POST") {
      const { userId, locationId, rating, comment } = await req.json();
      if (!comment) {
        return Response.json({ error: "comment is required" }, { status: 400 });
      }
      if (rating !== undefined && (rating < 1 || rating > 5)) {
        return Response.json(
          { error: "rating must be between 1 and 5" },
          { status: 400 }
        );
      }
      const [entry] = await db
        .insert(feedback)
        .values({ userId: userId ?? null, locationId: locationId ?? null, rating: rating ?? null, comment })
        .returning();
      return Response.json(entry, { status: 201 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/feedback", "/api/feedback/:id"],
};
