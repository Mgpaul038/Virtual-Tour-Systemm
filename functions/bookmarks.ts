import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { bookmarks } from "../../db/schema.js";
import { and, eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);
  const idStr = url.pathname.replace(/^\/api\/bookmarks\/?/, "") || null;
  const id = idStr ? parseInt(idStr, 10) : null;

  if (id) {
    if (req.method === "DELETE") {
      await db.delete(bookmarks).where(eq(bookmarks.id, id));
      return new Response(null, { status: 204 });
    }
  } else {
    if (req.method === "GET") {
      const userId = url.searchParams.get("userId");
      if (!userId) {
        return Response.json({ error: "userId query param required" }, { status: 400 });
      }
      const all = await db
        .select()
        .from(bookmarks)
        .where(eq(bookmarks.userId, parseInt(userId, 10)))
        .orderBy(bookmarks.createdAt);
      return Response.json(all);
    }

    if (req.method === "POST") {
      const { userId, locationId } = await req.json();
      if (!userId || !locationId) {
        return Response.json(
          { error: "userId and locationId are required" },
          { status: 400 }
        );
      }
      // Prevent duplicate bookmarks
      const [existing] = await db
        .select()
        .from(bookmarks)
        .where(
          and(
            eq(bookmarks.userId, userId),
            eq(bookmarks.locationId, locationId)
          )
        );
      if (existing) return Response.json(existing, { status: 200 });

      const [bookmark] = await db
        .insert(bookmarks)
        .values({ userId, locationId })
        .returning();
      return Response.json(bookmark, { status: 201 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/bookmarks", "/api/bookmarks/:id"],
};
