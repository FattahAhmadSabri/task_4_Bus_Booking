const {
  successResponse,
  errorResponse,
} = require("../middleware/responseHandling");
const busModel = require("../model/busModel");

const createBus = async (req, res) => {
  try {
    const { busNumber, totalSeat, availableSeat } = req.body;

    if (!busNumber || totalSeat == null || availableSeat == null) {
      return errorResponse(
        res,
        "Missing required fields: busNumber, totalSeat, availableSeat",
        400
      );
    }

    const bus = await busModel.createBus({
      busNumber,
      totalSeat,
      availableSeat,
    });

    return successResponse(res, "Bus created", bus, 201);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

const getBuses = async (req, res) => {
  try {
    const buses = await busModel.getAllBuses();
    return successResponse(res, "Buses fetched", buses);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

const getBus = async (req, res) => {
  try {
    const { id } = req.params;

    const bus = await busModel.getBusById(id);

    if (!bus) {
      return errorResponse(res, "Bus not found", 404);
    }

    return successResponse(res, "Bus fetched", bus);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

const getAvailableBuses = async (req, res) => {
  try {
    const { seats } = req.params;

    const buses = await busModel.getBusesWithAvailableSeats(seats);

    return successResponse(res, "Available buses fetched", buses);
  } catch (err) {
    return errorResponse(res, err.message || "Server error");
  }
};

module.exports = {
  createBus,
  getBuses,
  getBus,
  getAvailableBuses,
};