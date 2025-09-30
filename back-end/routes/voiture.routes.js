const express = require("express");
const router = express.Router();
const voitureCtrl = require("../controllers/voiture.controller");

router.post("/", voitureCtrl.createVoiture);
router.get("/", voitureCtrl.getVoitures);
router.get("/:id", voitureCtrl.getVoitureById);
router.put("/:id", voitureCtrl.updateVoiture);
router.delete("/:id", voitureCtrl.deleteVoiture);
router.post("/:voitureId/conducteurs", voitureCtrl.assignConducteurs);

module.exports = router;
