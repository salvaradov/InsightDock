const sql = require("mssql/msnodesqlv8"); // IMPORTANTE: msnodesqlv8
require("dotenv").config({ path: "./DBConfig.env" });

const config = {
  connectionString:
    process.env.DB_CONNECTION ||
    "Driver={SQL Server};Server=SALVARADOVPC\\SQLEXPRESS;Database=InsightDockDB;Uid=InsDockUser;Pwd=InsightDockPassword;",
  options: {
    trustServerCertificate: true,
    enableArithAbort: true
  }
};

let pool = null;

async function connectDB() {
  try {
    if (pool && pool.connected) {
      console.log("Reutilizando pool existente");
      return pool;
    }

    console.log("Creando pool de DB...");
    pool = await sql.connect(config);
    console.log("Pool de DB creado y conectado.");
    return pool;
  } catch (err) {
    console.error("❌ Error de conexión a la DB:", err);
    pool = null;
    throw err;
  }
}

module.exports = { sql, connectDB };