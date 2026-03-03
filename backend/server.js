const express = require("express");
const cors = require("cors");
const session = require("express-session");
const MSSQLStore = require("connect-mssql-v2");

const authRoutes = require("./routes/auth");
const cryptoRoutes = require("./routes/crypto");
const favoritesRoutes = require("./routes/favorites");
const { parseCSSVariable } = require("framer-motion");

const app = express();

// middlewares
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(express.json());


const sessionDBConfig= {
  user: process.env.DB_USER || "InsDockUser",
  password: process.env.DB_PASSWORD || "InsightDockPassword",
  server: process.env.DB_SERVER || "SALVARADOVPC\\SQLEXPRESS",
  database: process.env.DB_NAME || "InsightDockDB",
  options: {
    trustServerCertificate: true
  }
};

const sessionsStoreOptions = {
  table: "sessions",
  ttl: 1000 * 60 * 60 *24,
  autoRemove: true
};

app.use(session({
  //store: new MSSQLStore(sessionDBConfig, sessionsStoreOptions),
  secret: process.env.SESSION_SECRET || "deberiaPonerUnaBuenaClave479@1#2&3*1$012_+3^",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60,
    secure: false, // ***************poner en verdadero cuando este en produccion ****************
    sameSite: "lax"
  }
}));

// simple request logger para debug
app.use((req, res, next) => {
  console.log(new Date().toISOString(), req.method, req.url);
  next();
});

// rutas
app.use("/api/auth", authRoutes);
app.use("/crypto", cryptoRoutes);
app.use("/favorites", favoritesRoutes);

// ruta de prueba base
app.get("/", (req, res) => res.send("API viva"));

// manejo básico de errores 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint no encontrado" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));