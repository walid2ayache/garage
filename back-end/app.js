const express = require("express");
const cors = require("cors");

const voitureRoutes = require("./routes/voiture.routes");
const serviceRoutes = require("./routes/service.routes");
const conducteurRoutes = require("./routes/conducteur.routes");
const reparateurRoutes = require("./routes/reparateur.routes");
const reparationRoutes = require("./routes/reparation.routes");

const app = express();

// ✅ Enable CORS BEFORE routes
app.use(cors());

// ✅ Parse JSON BEFORE routes
app.use(express.json());

// ✅ Register routes
app.use("/api/voitures", voitureRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/conducteurs", conducteurRoutes);
app.use("/api/reparateurs", reparateurRoutes);
app.use("/api/reparations", reparationRoutes);

module.exports = app;
