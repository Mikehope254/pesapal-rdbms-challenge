import Database from "./database/Database.js";

const db = new Database();

db.createTable("users", {
  id: { type: "INT", primaryKey: true },
  email: { type: "STRING", unique: true },
  name: { type: "STRING", notNull: true },
  isActive: { type: "BOOLEAN" },
});

console.log(db.listTables());
