const express = require("express");
const router = express.Router();
const conducteurCtrl = require("../controllers/conducteur.controller");

router.post("/", conducteurCtrl.createConducteur);
router.get("/", conducteurCtrl.getConducteurs);
router.get("/:id", conducteurCtrl.getConducteurById);
router.put("/:id", conducteurCtrl.updateConducteur);
router.delete("/:id", conducteurCtrl.deleteConducteur);

module.exports = router;
