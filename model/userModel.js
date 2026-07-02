const db = require("../utils/db");

const createUser = async ({ name, email }) => {
  const [result] = await db.execute(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email]
  );

  return {
    id: result.insertId,
    name,
    email,
  };
};

const getUserById = async (id) => {
  const [rows] = await db.execute(
    "SELECT id, name, email FROM users WHERE id = ?",
    [id]
  );

  return rows[0] || null;
};

const getAllUsers = async () => {
  const [rows] = await db.execute(
    "SELECT id, name, email FROM users"
  );

  return rows;
};

module.exports = {
  createUser,
  getUserById,
  getAllUsers,
};