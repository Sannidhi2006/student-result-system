require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();


// Middleware

app.use(cors());

app.use(express.json());


// Routes

const router = require("./routes");

app.use("/", router);


// Test server

app.get("/server", (req, res) => {

  res.send("Student Result Server Running");

});


// Start server

app.listen(process.env.PORT || 5000, () => {

  console.log("Server running on http://localhost:5000");

});