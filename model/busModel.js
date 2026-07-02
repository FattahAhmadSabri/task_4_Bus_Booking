const db = require("../utils/db");

const createBus = async ({ busNumber, totalSeat, availableSeat }) => {
  const [result] = await db.execute(
    "INSERT INTO bus (busNumber, totalSeat, availableSeat) VALUES (?, ?, ?)",
    [busNumber, totalSeat, availableSeat],
  );

  return {
    id: result.insertId,
    busNumber,
    totalSeat,
    availableSeat,
  };
};

const getBusById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, busNumber, totalSeat, availableSeat FROM bus WHERE id = ?",
    [id],
  );

  return rows[0] || null;
};

const getAllBuses = async () => {
  const [rows] = await db.execute(
    "SELECT id, busNumber, totalSeat, availableSeat FROM bus",
  );

  return rows;
};

const getBusesWithAvailableSeats = async (seats) => {
  const [rows] = await db.execute(
    "SELECT id, busNumber, totalSeat, availableSeat FROM bus WHERE availableSeat > ?",
    [seats],
  );

  return rows;
};

module.exports = {
  createBus,
  getBusById,
  getAllBuses,
  getBusesWithAvailableSeats,
};
