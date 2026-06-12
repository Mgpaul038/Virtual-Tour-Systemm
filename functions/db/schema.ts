import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  timestamp,
} from "drizzle-orm/pg-core";

// Users — accounts for students, content managers, and administrators
export const users = pgTable("users", {
  id: serial().primaryKey(),
  name: text().notNull(),
  email: text().notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  role: text().notNull().default("student"), // admin | manager | student
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tour locations — campus areas available in the virtual tour
export const tourLocations = pgTable("tour_locations", {
  id: text().primaryKey(), // e.g. 'main-gate', 'library'
  title: text().notNull(),
  description: text().notNull(),
  icon: text().notNull(),
  imageUrl: text("image_url"),
  pan: integer().notNull().default(0),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Tour visits — log each time an authenticated user views a location
export const tourVisits = pgTable("tour_visits", {
  id: serial().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  locationId: text("location_id")
    .notNull()
    .references(() => tourLocations.id),
  visitedAt: timestamp("visited_at").defaultNow(),
});

// Bookmarks — locations saved by students for easy return access
export const bookmarks = pgTable("bookmarks", {
  id: serial().primaryKey(),
  userId: integer("user_id")
    .notNull()
    .references(() => users.id),
  locationId: text("location_id")
    .notNull()
    .references(() => tourLocations.id),
  createdAt: timestamp("created_at").defaultNow(),
});

// Feedback — ratings and comments submitted by tour visitors
export const feedback = pgTable("feedback", {
  id: serial().primaryKey(),
  userId: integer("user_id").references(() => users.id), // null = anonymous
  locationId: text("location_id").references(() => tourLocations.id), // null = general
  rating: integer(), // 1–5
  comment: text().notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});
