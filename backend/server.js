require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();


// Middleware

app.use(cors());

app.use(express.json());


// Serve the handcrafted frontend from the Express server

app.use(express.static(path.join(__dirname, "..", "frontend")));


// Routes

const router = require("./routes");

app.use("/", router);


// Test server

app.get("/server", (req, res) => {

  res.send("Student Result Server Running");

});


// Start server

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});