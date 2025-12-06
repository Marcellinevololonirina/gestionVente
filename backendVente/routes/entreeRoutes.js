const router = require("express").Router();
const controller = require("../controllers/entreeController");
const auth = require("../middlewares/auth.middleware");

router.get("/liste", auth, controller.getAll);
router.get("/:id", auth, controller.getById);
router.post("/create", auth, controller.create);
router.delete("/delete/:id", auth, controller.delete);

module.exports = router;