
/*
const bcrypt = require("bcrypt");

const saltRounds = 10;
const plainPassword = "12345";

async function run() {
  const hash = await bcrypt.hash(plainPassword, saltRounds);
  console.log("Hash generado:", hash);
}

run(); */


const sql = require("mssql/msnodesqlv8");

const config = {
  connectionString: "Driver={SQL Server};Server=SALVARADOVPC\\SQLEXPRESS;Database=InsightDockDB;Uid=InsDockUser;Pwd=InsightDockPassword;",
  options: {
    trustServerCertificate: true
  }
};

sql.connect(config)
  .then(() => console.log("Conexión OK"))
  .catch(err => console.error("Error de conexión:", err));