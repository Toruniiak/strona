import { pgTable, serial, varchar, text, integer, boolean, timestamp, jsonb, decimal, pgEnum, bigserial } from "drizzle-orm/pg-core";

// Enums
export const newsCategoryEnum = pgEnum("news_category", ["general", "update", "event", "maintenance", "announcement"]);
export const serverStatusEnum = pgEnum("server_status", ["online", "offline", "saving", "restarting"]);
export const accountTypeEnum = pgEnum("account_type", ["free", "premium", "vip"]);
export const taskStatusEnum = pgEnum("task_status", ["active", "completed", "expired"]);

// News table
export const news = pgTable("news", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  slug: varchar("slug", { length: 255 }).notNull().unique(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: newsCategoryEnum("category").notNull().default("general"),
  author: varchar("author", { length: 100 }).notNull().default("Azonera Team"),
  imageUrl: varchar("image_url", { length: 500 }),
  tags: text("tags").array(),
  views: integer("views").notNull().default(0),
  published: boolean("published").notNull().default(true),
  pinned: boolean("pinned").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Characters table
export const characters = pgTable("characters", {
  id: serial("id").primaryKey(),
  accountId: integer("account_id").notNull(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  level: integer("level").notNull().default(8),
  vocation: varchar("vocation", { length: 50 }).notNull().default("knight"),
  experience: integer("experience").notNull().default(4200),
  health: integer("health").notNull().default(185),
  mana: integer("mana").notNull().default(35),
  strength: integer("strength").notNull().default(20),
  dexterity: integer("dexterity").notNull().default(20),
  intelligence: integer("intelligence").notNull().default(20),
  guildId: integer("guild_id"),
  positionX: integer("position_x").notNull().default(1000),
  positionY: integer("position_y").notNull().default(1000),
  positionZ: integer("position_z").notNull().default(7),
  outfitId: integer("outfit_id").notNull().default(128),
  town: varchar("town", { length: 100 }).notNull().default("Thais"),
  sex: varchar("sex", { length: 10 }).notNull().default("male"),
  deleted: boolean("deleted").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  lastLogin: timestamp("last_login"),
});

// Guilds table
export const guilds = pgTable("guilds", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull().unique(),
  motd: text("motd"),
  logoUrl: varchar("logo_url", { length: 500 }),
  level: integer("level").notNull().default(1),
  points: integer("points").notNull().default(0),
  founded: timestamp("founded").notNull().defaultNow(),
  openJoin: boolean("open_join").notNull().default(false),
  warWins: integer("war_wins").notNull().default(0),
  warLosses: integer("war_losses").notNull().default(0),
});

// Bosses table
export const bosses = pgTable("bosses", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  imageUrl: varchar("image_url", { length: 500 }),
  level: integer("level").notNull().default(100),
  health: integer("health").notNull().default(10000),
  expReward: integer("exp_reward").notNull().default(5000),
  race: varchar("race", { length: 50 }),
  difficulty: varchar("difficulty", { length: 20 }).default("medium"),
  respawn: varchar("respawn", { length: 50 }).default("24h"),
  location: varchar("location", { length: 100 }),
  description: text("description"),
  loot: jsonb("loot"),
  resistances: jsonb("resistances"),
  abilities: jsonb("abilities"),
  tactics: text("tactics"),
  bestiaryClass: varchar("bestiary_class", { length: 50 }),
  occurrence: varchar("occurrence", { length: 50 }).default("normal"),
  positionX: integer("position_x"),
  positionY: integer("position_y"),
  positionZ: integer("position_z"),
});

// Monsters table
export const monsters = pgTable("monsters", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  imageUrl: varchar("image_url", { length: 500 }),
  level: integer("level").notNull().default(1),
  health: integer("health").notNull().default(100),
  expReward: integer("exp_reward").notNull().default(50),
  race: varchar("race", { length: 50 }),
  element: varchar("element", { length: 50 }).default("physical"),
  damage: varchar("damage", { length: 50 }),
  armor: integer("armor").default(0),
  speed: integer("speed").default(100),
  abilities: jsonb("abilities"),
  loot: jsonb("loot"),
  location: varchar("location", { length: 200 }),
  behaviour: varchar("behaviour", { length: 50 }).default("neutral"),
  type: varchar("type", { length: 50 }).default("normal"),
  bestiaryClass: varchar("bestiary_class", { length: 50 }),
  difficulty: varchar("difficulty", { length: 20 }).default("medium"),
  hitPoints: integer("hit_points"),
  manaPoints: integer("mana_points"),
  maxDamage: integer("max_damage"),
  armorPoints: integer("armor_points"),
  experiencePoints: integer("experience_points"),
  summons: integer("summons"),
  spells: text("spells"),
});

// Items table
export const items = pgTable("items", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  imageUrl: varchar("image_url", { length: 500 }),
  itemId: integer("item_id"),
  type: varchar("type", { length: 50 }).notNull().default("other"),
  weight: decimal("weight", { precision: 8, scale: 2 }).default("0"),
  value: integer("value").default(0),
  description: text("description"),
  stats: jsonb("stats"),
  attributes: jsonb("attributes"),
  requiredLevel: integer("required_level").default(0),
  requiredVocation: varchar("required_vocation", { length: 100 }),
  stackable: boolean("stackable").default(false),
  duration: integer("duration"),
  cooldown: integer("cooldown"),
 imbuable: boolean("imbuable").default(false),
  article: varchar("article", { length: 20 }),
  slot: varchar("slot", { length: 50 }),
});

// NPCs table
export const npcs = pgTable("npcs", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  slug: varchar("slug", { length: 100 }).notNull().unique(),
  imageUrl: varchar("image_url", { length: 500 }),
  location: varchar("location", { length: 200 }),
  town: varchar("town", { length: 100 }),
  type: varchar("type", { length: 50 }).default("standard"),
  services: jsonb("services"),
  dialogue: text("dialogue"),
  positionX: integer("position_x"),
  positionY: integer("position_y"),
  positionZ: integer("position_z"),
});

// Quests table
export const quests = pgTable("quests", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  level: integer("level").default(1),
  category: varchar("category", { length: 50 }).default("main"),
  description: text("description"),
  walkthrough: text("walkthrough"),
  rewards: jsonb("rewards"),
  requirements: jsonb("requirements"),
  duration: varchar("duration", { length: 50 }),
  difficulty: varchar("difficulty", { length: 20 }).default("medium"),
  startedBy: varchar("started_by", { length: 100 }),
  location: varchar("location", { length: 200 }),
  membersOnly: boolean("members_only").default(false),
});

// Server stats table
export const serverStats = pgTable("server_stats", {
  id: serial("id").primaryKey(),
  totalPlayers: integer("total_players").notNull().default(0),
  onlinePlayers: integer("online_players").notNull().default(0),
  peakPlayers: integer("peak_players").notNull().default(0),
  totalGuilds: integer("total_guilds").notNull().default(0),
  totalKills: integer("total_kills").notNull().default(0),
  totalDeaths: integer("total_deaths").notNull().default(0),
  serverUptime: integer("server_uptime").notNull().default(0),
  serverStatus: serverStatusEnum("server_status").notNull().default("online"),
  lastServerSave: timestamp("last_server_save").defaultNow(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Kill statistics
export const killStats = pgTable("kill_stats", {
  id: serial("id").primaryKey(),
  killerName: varchar("killer_name", { length: 100 }),
  killerLevel: integer("killer_level"),
  killerVocation: varchar("killer_vocation", { length: 50 }),
  victimName: varchar("victim_name", { length: 100 }).notNull(),
  victimLevel: integer("victim_level"),
  victimVocation: varchar("victim_vocation", { length: 50 }),
  area: varchar("area", { length: 100 }),
  method: varchar("method", { length: 50 }),
  timestamp: timestamp("timestamp").notNull().defaultNow(),
});

// Highscores
export const highscores = pgTable("highscores", {
  id: serial("id").primaryKey(),
  characterId: integer("character_id").notNull(),
  category: varchar("category", { length: 50 }).notNull().default("experience"),
  value: integer("value").notNull().default(0),
  rank: integer("rank").notNull().default(0),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

// Events table
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  imageUrl: varchar("image_url", { length: 500 }),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  type: varchar("type", { length: 50 }).default("standard"),
  rewards: jsonb("rewards"),
  active: boolean("active").notNull().default(true),
});

// Achievements table
export const achievements = pgTable("achievements", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  points: integer("points").notNull().default(1),
  category: varchar("category", { length: 50 }),
  secret: boolean("secret").default(false),
  imageUrl: varchar("image_url", { length: 500 }),
});

// Imbuements table
export const imbuements = pgTable("imbuements", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  slug: varchar("slug", { length: 200 }).notNull().unique(),
  description: text("description"),
  type: varchar("type", { length: 50 }),
  tier: varchar("tier", { length: 20 }).default("basic"),
  duration: integer("duration"),
  strength: integer("strength"),
  requiredLevel: integer("required_level").default(0),
  materials: jsonb("materials"),
  imageUrl: varchar("image_url", { length: 500 }),
});

// Routes/paths table
export const routes = pgTable("routes", {
  id: serial("id").primaryKey(),
  path: varchar("path", { length: 200 }).notNull().unique(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  parent: varchar("parent", { length: 200 }),
  sortOrder: integer("sort_order").notNull().default(0),
  visible: boolean("visible").notNull().default(true),
});

// Accounts table (login/register backend for /account/*)
export const accounts = pgTable("accounts", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 32 }).notNull().unique(),
  email: varchar("email", { length: 255 }).notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  premiumDays: integer("premium_days").notNull().default(0),
  coins: integer("coins").notNull().default(0),
  role: varchar("role", { length: 16 }).notNull().default("player"), // player | admin
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Sessions table (cookie-backed auth for /account/*)
export const sessions = pgTable("sessions", {
  id: serial("id").primaryKey(),
  token: varchar("token", { length: 128 }).notNull().unique(),
  accountId: integer("account_id")
    .notNull()
    .references(() => accounts.id, { onDelete: "cascade" }),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});
