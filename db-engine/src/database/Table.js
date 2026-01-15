class Table {
  constructor(name, schema) {
    this.name = name;
    this.schema = schema;
    this.rows = [];
    this.indexes = {}; // for primary & unique keys
  }

  insert(row) {
    // 1. Schema validation
    this.schema.validateRow(row);

    // 2. Enforce primary key
    if (this.schema.primaryKey) {
      const pk = this.schema.primaryKey;
      const pkValue = row[pk];

      if (pkValue === undefined) {
        throw new Error(`Primary key '${pk}' is required`);
      }

      if (!this.indexes[pk]) {
        this.indexes[pk] = new Map();
      }

      if (this.indexes[pk].has(pkValue)) {
        throw new Error(
          `Duplicate primary key value '${pkValue}' for column '${pk}'`
        );
      }

      this.indexes[pk].set(pkValue, row);
    }

    // 3. Enforce unique columns
    for (const [columnName, definition] of Object.entries(
      this.schema.columns
    )) {
      if (!definition.unique) continue;

      const value = row[columnName];
      if (value === undefined) continue;

      if (!this.indexes[columnName]) {
        this.indexes[columnName] = new Map();
      }

      if (this.indexes[columnName].has(value)) {
        throw new Error(
          `Duplicate value '${value}' for unique column '${columnName}'`
        );
      }

      this.indexes[columnName].set(value, row);
    }

    // 4. Insert row
    this.rows.push(row);
  }

  selectAll() {
    return this.rows;
  }
}

module.exports = Table;
