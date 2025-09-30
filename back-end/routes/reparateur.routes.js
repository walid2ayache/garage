const express = require("express");
const router = express.Router();
const reparateurController = require("../controllers/reparateur.controller");
const conducteurController = require("../controllers/conducteur.controller");

router.post("/", reparateurController.createReparateur);
router.get("/", reparateurController.getReparateurs);
router.get("/:id", reparateurController.getReparateurById);
router.put("/:id", reparateurController.updateReparateur);
router.delete("/:id", reparateurController.deleteReparateur);
router.post("/:conducteurId/voitures", conducteurController.assignVoitures);

module.exports = router;
