const router = require("express").Router();
const clientController = require("../controllers/clientController");
const authMiddleware = require("../middlewares/auth.middleware"); // Si tu as JWT

router.get("/liste", authMiddleware, clientController.getAllClients);
router.get("/:id", authMiddleware, clientController.getClientById);
router.post("/create", authMiddleware, clientController.createClient);
router.put("/edit/:id", authMiddleware, clientController.updateClient);
router.delete("/delete/:id", authMiddleware, clientController.deleteClient);

module.exports = router;