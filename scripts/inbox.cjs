const { DatabaseSync } = require("node:sqlite");
const db = new DatabaseSync("data/inquiries.sqlite", { readOnly: true });
try {
  const rows = db
    .prepare(
      "SELECT datetime(created_at/1000,'unixepoch') AS utc, name,email,stage,budget,message FROM inquiries ORDER BY created_at DESC LIMIT 50",
    )
    .all();
  console.log(JSON.stringify(rows, null, 2));
} finally {
  db.close();
}
