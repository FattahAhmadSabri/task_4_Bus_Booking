const express = require("express");
const port = process.env.PORT || 4000;
const userRoutes = require("./routes/userRoutes");
const busRoutes = require("./routes/busRoutes");
const db = require("./utils/db");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "booking open" });
});

app.use("/", userRoutes);
app.use("/", busRoutes);


  app.listen(port, () => {
  console.log(`server connected on port ${port}`);
    });



