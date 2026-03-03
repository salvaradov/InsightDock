

const express = require("express");
const {addFavorite, deleteFavorite, getFavorites} = require("../Controllers/favoritesController");

const router = express.Router();

router.post("/add", addFavorite);

router.post("/delete", deleteFavorite);

router.get("/list", getFavorites);

module.exports = router;

