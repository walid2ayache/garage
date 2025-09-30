const express = require("express");
const router = express.Router();
const reparationCtrl = require("../controllers/reparation.controller");

router.post("/", reparationCtrl.createReparation);
router.get("/", reparationCtrl.getReparations);
router.get("/:id", reparationCtrl.getReparationById);
router.put("/:id", reparationCtrl.updateReparation);
router.delete("/:id", reparationCtrl.deleteReparation);
router.patch("/:id/finish", reparationCtrl.finishReparation);
router.patch("/:id/stop", reparationCtrl.stopReparation);
module.exports = router;
