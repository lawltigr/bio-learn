const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");
const dbPath = path.join(
    __dirname,
    "../data/biolearn.db"
);
fs.mkdirSync(path.dirname(dbPath), {
    recursive: true
});
const db = new Database(dbPath);
db.pragma("foreign_keys = ON");
const schemaPath = path.join(
    __dirname,
    "scheme.sql"
);
const schema = fs.readFileSync(
    schemaPath,
    "utf8"
);

db.exec(schema);
console.log("SQLite database connected");

module.exports = db;