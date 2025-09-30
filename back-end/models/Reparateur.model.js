const mongoose = require("mongoose");

const reparateurSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialite: { type: String },
    phone: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Reparateur", reparateurSchema);
