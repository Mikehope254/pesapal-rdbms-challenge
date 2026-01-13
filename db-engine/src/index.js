const Database = require("./database/Database");

const db = new Database("test_db");

db.createTable("users", {
  id: "INT",
  name: "STRING",
});

console.log(db.listTables());
