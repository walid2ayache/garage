const mongoose = require("mongoose");
const app = require("./app");

const PORT = 5000;
// Use localhost for safe local dev. Replace with LAN IP if you want other PCs to connect.
const MONGO_URI = "mongodb://127.0.0.1:27017/garage";

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("✅ MongoDB connected");
    // Start server, listen on all network interfaces
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`🚀 Server running on http://0.0.0.0:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB connection error:", err);
  });
