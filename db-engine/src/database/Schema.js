class Schema {
  constructor(columns = {}) {
    /**
     * columns example:
     * {
     *   id: { type: 'INT', primaryKey: true },
     *   email: { type: 'STRING', unique: true },
     *   name: { type: 'STRING', notNull: true }
     * }
     */
    this.columns = columns;
    this.primaryKey = null;

    this._validateSchema();
  }

  _validateSchema() {
    for (const [columnName, definition] of Object.entries(this.columns)) {
      if (!definition.type) {
        throw new Error(`Column '${columnName}' must have a type`);
      }

      if (definition.primaryKey) {
        if (this.primaryKey) {
          throw new Error("Only one primary key is allowed");
        }
        this.primaryKey = columnName;
      }
    }
  }

  validateRow(row) {
    for (const [columnName, definition] of Object.entries(this.columns)) {
      const value = row[columnName];

      if (definition.notNull && (value === null || value === undefined)) {
        throw new Error(`Column '${columnName}' cannot be null`);
      }

      if (value !== undefined && !this._validateType(value, definition.type)) {
        throw new Error(
          `Invalid type for column '${columnName}'. Expected ${definition.type}`
        );
      }
    }
  }

  _validateType(value, type) {
    switch (type) {
      case "INT":
        return Number.isInteger(value);
      case "STRING":
        return typeof value === "string";
      case "BOOLEAN":
        return typeof value === "boolean";
      default:
        throw new Error(`Unsupported type '${type}'`);
    }
  }
}

export default Schema;
