require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.disable("x-powered-by");


// Middleware

app.use(cors());

app.use(express.json({ limit: "100kb" }));


// Serve the handcrafted frontend from the Express server

app.use(express.static(path.join(__dirname, "..", "frontend")));


// Routes

const router = require("./routes");

app.use("/", router);


// Test server

app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "Student Result Server" });
});

app.get("/server", (req, res) => {

  res.send("Student Result Server Running");

});

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});


// Start server

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});