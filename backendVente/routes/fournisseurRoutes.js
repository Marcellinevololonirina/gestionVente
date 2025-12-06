const router = require("express").Router();
const controller = require("../controllers/fournisseurController");
const auth = require("../middlewares/auth.middleware");

router.get("/liste", auth, controller.getAll);
router.get("/:id", auth, controller.getById);
router.post("/create", auth, controller.create);
router.put("/edit/:id", auth, controller.update);
router.delete("/delete/:id", auth, controller.delete);

module.exports = router;
