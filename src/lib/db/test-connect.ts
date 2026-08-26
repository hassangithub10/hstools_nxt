import mysql from "mysql2/promise";

async function testConnections() {
  const configs = [
    { name: "MySQL port 3306 (empty password)", host: "127.0.0.1", port: 3306, user: "root", password: "" },
    { name: "MySQL port 3306 (password 'root')", host: "127.0.0.1", port: 3306, user: "root", password: "root" },
    { name: "MySQL port 3306 (password 'password123')", host: "127.0.0.1", port: 3306, user: "root", password: "password123" },
    { name: "MySQL port 3307 (empty password)", host: "127.0.0.1", port: 3307, user: "root", password: "" },
    { name: "MySQL port 3307 (password 'root')", host: "127.0.0.1", port: 3307, user: "root", password: "root" },
  ];

  for (const cfg of configs) {
    try {
      const conn = await mysql.createConnection({
        host: cfg.host,
        port: cfg.port,
        user: cfg.user,
        password: cfg.password,
      });
      console.log(`✅ SUCCESS connecting to: ${cfg.name}`);
      await conn.query("CREATE DATABASE IF NOT EXISTS hstools;");
      console.log("✅ Database 'hstools' verified/created!");
      await conn.end();
      return { success: true, cfg };
    } catch (err: any) {
      console.log(`❌ Failed ${cfg.name}: ${err.message}`);
    }
  }
  return { success: false };
}

testConnections();
