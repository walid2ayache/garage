const mongoose = require("mongoose");

const conducteurSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    permis: { type: String, required: true, unique: true }, // Driving license
    phone: { type: String },
    voitures: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Voiture",
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Conducteur", conducteurSchema);
