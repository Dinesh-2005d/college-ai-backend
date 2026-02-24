const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// ✅ MongoDB Connection
mongoose.connect(
  "mongodb+srv://collegeadmin:College8489@collegeadmin.cdemmuu.mongodb.net/collegeAI?retryWrites=true&w=majority"
)
.then(() => {
  console.log("MongoDB Connected ✅");
})
.catch((err) => {
  console.log("Database Error ❌", err.message);
});

// Test route
app.get("/", (req, res) => {
  res.send("College AI Backend Running 🚀");
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000 🔥");
});