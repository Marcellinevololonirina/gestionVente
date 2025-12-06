const router = require("express").Router();
const client_controller = require("../controllers/clientController");
const authMiddleware = require("../middlewares/auth.middleware");

router.get("/liste", authMiddleware, client_controller.getAllClients);
router.get("/:idclient", authMiddleware, client_controller.getClientById);
router.post("/create", authMiddleware, client_controller.createClient);
router.put("/edit/:idclient", authMiddleware, client_controller.updateClient);

module.exports = router;
