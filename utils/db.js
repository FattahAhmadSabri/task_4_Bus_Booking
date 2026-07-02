const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "@SQL321",
  database: "mytestdb",
});

connection.connect((err) => {
  if (err) {
    console.log(err);
    return;
  }

  console.log("Database connected");

  connection.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100),
      email VARCHAR(100)
    )
  `);

  connection.execute(`
    CREATE TABLE IF NOT EXISTS bus (
      id INT AUTO_INCREMENT PRIMARY KEY,
      busNumber VARCHAR(20),
      totalSeat INT,
      availableSeat INT
    )
  `);

  console.log("Tables created");
});

module.exports = connection.promise();