import { defineConfig } from "drizzle-kit";
import path from "node:path";

export default defineConfig({
	out: "./drizzle",
	schema: "./src/schema.ts",
	dialect: "sqlite",
	dbCredentials: {
		url: "./data/db.sqlite",
	},
});
