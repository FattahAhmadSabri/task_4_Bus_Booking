const express = require("express");
const router = express.Router();
const busController = require("../controller/busController");

router.post("/buses", busController.createBus);
router.get("/buses", busController.getBuses);
router.get("/buses/available/:seats", busController.getAvailableBuses);
router.get("/buses/:id", busController.getBus);


module.exports = router;
