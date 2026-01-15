import Schema from "./Schema.js";
import Table from "./Table.js";

class Database {
  constructor(name = "default") {
    this.name = name;
    this.tables = {}; // { tableName: Table }
  }

  createTable(tableName, schema) {
    if (this.tables[tableName]) {
      throw new Error(`Table '${tableName}' already exists`);
    }

    const schema = new Schema(schemaDefinition);

    this.tables[tableName] = {
      name: tableName,
      schema,
      rows: [],
    };
  }

  getTable(tableName) {
    const table = this.tables[tableName];
    if (!table) {
      throw new Error(`Table '${tableName}' does not exist`);
    }
    return table;
  }

  listTables() {
    return Object.keys(this.tables);
  }
}

export default Database;
