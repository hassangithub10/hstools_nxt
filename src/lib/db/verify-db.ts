import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });
dotenv.config();

import mysql from "mysql2/promise";

async function verifyDb() {
  const connection = await mysql.createConnection(
    process.env.DATABASE_URL || "mysql://root:@localhost:3306/hstools"
  );

  const [tables] = await connection.query("SHOW TABLES;");
  console.log("📊 Database Tables in 'hstools':", tables);

  const [categories]: any = await connection.query("SELECT COUNT(*) as count FROM categories;");
  const [tools]: any = await connection.query("SELECT status, COUNT(*) as count FROM tools GROUP BY status;");
  const [admin]: any = await connection.query("SELECT email, role FROM admin_users;");

  console.log("📁 Categories Count:", categories[0].count);
  console.log("🛠️ Tools Count by Status:", tools);
  console.log("👤 Admin Users:", admin);

  await connection.end();
}

verifyDb();
