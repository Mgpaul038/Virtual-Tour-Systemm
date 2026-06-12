import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { users } from "../../db/schema.js";
import { eq } from "drizzle-orm";

export default async (req: Request) => {
  const url = new URL(req.url);
  const idStr = url.pathname.replace(/^\/api\/users\/?/, "") || null;
  const id = idStr ? parseInt(idStr, 10) : null;

  if (id) {
    if (req.method === "GET") {
      const [user] = await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          isActive: users.isActive,
          createdAt: users.createdAt,
        })
        .from(users)
        .where(eq(users.id, id));
      if (!user) return new Response("Not found", { status: 404 });
      return Response.json(user);
    }

    if (req.method === "PUT") {
      const body = await req.json();
      // Never allow updating passwordHash through this endpoint
      const { passwordHash: _ignored, ...safe } = body;
      const [updated] = await db
        .update(users)
        .set({ ...safe, updatedAt: new Date() })
        .where(eq(users.id, id))
        .returning({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          isActive: users.isActive,
        });
      if (!updated) return new Response("Not found", { status: 404 });
      return Response.json(updated);
    }

    if (req.method === "DELETE") {
      await db.update(users).set({ isActive: false }).where(eq(users.id, id));
      return new Response(null, { status: 204 });
    }
  } else {
    if (req.method === "GET") {
      const all = await db
        .select({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          isActive: users.isActive,
          createdAt: users.createdAt,
        })
        .from(users)
        .orderBy(users.createdAt);
      return Response.json(all);
    }

    if (req.method === "POST") {
      const { name, email, passwordHash, role } = await req.json();
      const [user] = await db
        .insert(users)
        .values({ name, email, passwordHash, role: role ?? "student" })
        .returning({
          id: users.id,
          name: users.name,
          email: users.email,
          role: users.role,
          createdAt: users.createdAt,
        });
      return Response.json(user, { status: 201 });
    }
  }

  return new Response("Method not allowed", { status: 405 });
};

export const config: Config = {
  path: ["/api/users", "/api/users/:id"],
};
