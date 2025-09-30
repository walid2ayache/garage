const express = require("express");
const router = express.Router();
const serviceCtrl = require("../controllers/service.controller");

router.post("/", serviceCtrl.createService);
router.get("/", serviceCtrl.getServices);
router.get("/:id", serviceCtrl.getServiceById);
router.put("/:id", serviceCtrl.updateService);
router.delete("/:id", serviceCtrl.deleteService);

module.exports = router;
