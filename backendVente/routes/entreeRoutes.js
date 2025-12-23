// routes/entreeRoutes.js
const router = require("express").Router();
const controller = require("../controllers/entreeController");
const auth = require("../middlewares/auth.middleware");

// 🔹 Liste de toutes les entrées
router.get("/", controller.getAll);

// 🔹 Détail d’une entrée
router.get("/:id", auth, controller.getById);

// 🔹 Création d’une entrée
router.post("/", auth, controller.create);

// 🔹 Mise à jour d’une entrée
router.put("/:id", auth, controller.update);

// 🔹 Suppression d’une entrée
router.delete("/:id", auth, controller.delete);

module.exports = router;
