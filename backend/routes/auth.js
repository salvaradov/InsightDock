const express = require("express");
const bcrypt = require("bcryptjs");
const { logIn, signUp } = require("../Controllers/UserRepository");
const {fetchUserFavorites} = require("../Controllers/favoritesController");

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  console.log("Login request body:", req.body);
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Faltan credenciales" });
  }

  try {
    // Obtener usuario desde la DB
    const user = await logIn(username);

    if (!user) {
      return res.status(401).json({ success: false, message: "Usuario o contraseña inválidos" });
    }

    // Comparar password ingresado con hash de la DB
    const dbHash = user.PasswordHash || "";
    const isMatch = bcrypt.compareSync(password, dbHash);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Usuario o contraseña inválidos" });
    }

    req.session.user = {
      id: user.id_User,
      username: user.Username,
      rol: user.RolNombre
    };

    const favorites = await fetchUserFavorites(user.id_User);
    

    // Devolver un objeto seguro al frontend
    const safeUser = {
      id: user.id_User,
      username: user.Username,
      email: user.email,
      rol_id: user.rol_id,
      rol_nombre: user.RolNombre
    };

    return res.json({success: true, user: safeUser, favorites});

    return res.json({ success: true, user: safeUser });

  } catch (err) {
    console.error("Error en login:", err);
    return res.status(500).json({ success: false, message: "Error interno del servidor" });
  }
});

router.get("/protegido", (req, res) => {
  if (!req.session.user) return res.status(401).json({ success: false, message: "No autorizado" });
  res.json({ success: true, user: req.session.user });
});

router.post("/logout", (req, res) => {
  if(req.session){
    req.session.destroy(err =>{
      if(err){
        console.log("Error al cerrar sesion: ", err);
        return res.status(500).json({success: false, message: "No se pudo cerrar sesion"});

      }

      res.clearCookie("connect.sid", {path: "/"});
      return res.json({success: true, message: "Sesion Cerrada!"});
    });
  }else{
    res.json({success: true, message: "Sesion Cerrada"});
  }
});

router.post("/signup", async (req, res) => {
  const {username, email, password, confirmPassword } = req.body;

  if(!username || !email || !password || !confirmPassword){
    return res.status(400).json({success: false, message: "Todos los campos son obligatorios"});
  }

  if(password !== confirmPassword){
    return res.status(400).json({ success: false, message: "Las contrasennas no coinciden"});
  }

  try{

    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = await signUp(username, email, passwordHash);

    if(!newUser){
      return res.status(400).json({success: false, message: "No se pudo crear el usuario"});

    }

    req.session.user ={
      id: newUser.id_User, 
      username: newUser.Username,
      rol: newUser.RolNombre
    };

    res.json({
      success: true,
      message: "Usuraio creado exitosamente",
      user: {
        id: newUser.id_User,
        username: newUser.Username,
        email: newUser.email,
        rol_nombre: newUser.RolNombre
      }
    });

  }catch(err) {
    console.error("Error en signup: ", err);
    res.status(500).json({success: false, message: "Error interno del servidor"});
  }

})



module.exports = router;