const { connectDB, sql } = require("../db/Database");

async function addFavorite(req, res) {
  try {
    if (!req.session.user) {
      return res.status(401).json({ success: false, message: "No autorizado" });
    }

    const userId = req.session.user.id; // id user se saca de sesion
    const { symbol } = req.body;

    console.log("Usuario en sesion: " , req.session.user);

    const pool = await connectDB();

    await pool.request()
      .input("UserId", sql.Int, userId)
      .input("CoinSymbol", sql.NVarChar(20), symbol)
      .execute("AddFavorite");

    const resultCheck = await pool.request()
        .input("UserId", sql.Int, userId)
        .query("SELECT * FROM UserFavorites WHERE userId = @UserId");

    console.log("Favoritos actuales:", resultCheck.recordset);

    res.json({ success: true, message: "Favorito agregado" });
  } catch (err) {
    console.error("Error en addFavorite:", err);
    res.status(500).json({ success: false, message: "Error al agregar favorito" });
  }
}

async function deleteFavorite(req, res) {
  try {
    if (!req.session.user) {
      return res.status(401).json({ success: false, message: "No autorizado" });
    }

    const userId = req.session.user.id; // tambien aqui se saca de sesion
    const { symbol } = req.body;

    const pool = await connectDB();

    await pool.request()
      .input("UserId", sql.Int, userId)
      .input("CoinSymbol", sql.NVarChar(20), symbol)
      .execute("DeleteFavorite");

    res.json({ success: true, message: "Favorito eliminado" });
  } catch (err) {
    console.error("Error en deleteFavorite:", err);
    res.status(500).json({ success: false, message: "Error al eliminar favorito" });
  }
}

async function getFavorites(req, res){
  try{
    if(!req.session.user){
      return res.status(401).json({success: false, message: "No autorizado get"});
    }

    const userId = req.session.user.id;

    const pool = await connectDB();

    const result = await pool.request()
      .input("UserID", sql.Int, userId)
      .execute("consultarFavoritosUsuario");

    // recordset devuelve algo como: [{symbol: "BTC/USD"}, {symbol: "ETH/USD"}]
    const favorites = result.recordset.map( row => row.symbol);

    return res.json({success: true, favorites});

  }catch(err){
    console.error("Error en getFavorites: ", err);
    return res.status(500).json({success: false, message: "Error interno del servidor"});
  }
}

//GetFavorites helper
async function fetchUserFavorites(userId){
  const pool =await connectDB();
  const result = await pool.request()
    .input("UserID", sql.Int, userId)
    .execute("consultarFavoritosUsuario");
  
  return result.recordset.map(r => r.symbol);
}

module.exports = { addFavorite, deleteFavorite, getFavorites, fetchUserFavorites };