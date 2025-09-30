const mongoose = require("mongoose");

const voitureSchema = new mongoose.Schema(
  {
    matricule: { type: String, required: true, unique: true }, // Plate number
    marque: { type: String, required: true },
    etat: {
      type: String,
      enum: ["en_service", "en_reparation"],
      default: "en_service",
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    conducteurs: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Conducteur",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Voiture", voitureSchema);
