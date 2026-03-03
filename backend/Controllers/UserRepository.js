const { connectDB, sql } = require("../db/Database");
const bcrypt = require("bcryptjs");

// Devuelve el usuario por Username usando el SP LogIn
async function logIn(username) {
  try {
    console.log("logIn -> conectando al pool...");
    const pool = await connectDB();

    console.log("logIn -> ejecutando SP LogIn con:", { username });
    const result = await pool.request()
      .input("Username", sql.VarChar(50), username)
      .execute("LogIn"); // SP que devuelve PasswordHash entre otros campos

    console.log("logIn -> resultado SP:", result.recordset);

    return result.recordset && result.recordset.length > 0 ? result.recordset[0] : null;
  } catch (err) {
    console.error("❌ Error en logIn:", err);
    throw err;
  }
}


async function signUp(username, email, passwordHash) {
  try {
    console.log("signUp => conectando al pool....");
    const pool = await connectDB();

    console.log("signUP => ejecutando SP SignUp con:", { username, email });
    const result = await pool.request()
      .input("Username", sql.VarChar(50), username)
      .input("Email", sql.VarChar(100), email)
      .input("PasswordHash", sql.VarChar(255), passwordHash)
      .execute("SignUp");

    console.log("signUp -> resultado SP:", result.recordset);

    return result.recordset && result.recordset.length > 0 ? result.recordset[0] : null;
  } catch (err) {
    console.error("❌ Error en signUp:", err);
    throw err;
  }
}


module.exports = { logIn, signUp };
