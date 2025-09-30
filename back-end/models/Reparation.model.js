const mongoose = require("mongoose");

const reparationSchema = new mongoose.Schema(
  {
    voiture: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Voiture",
      required: true,
    },
    reparateur: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true, // ✅ make it required if description must always exist
      trim: true,
    },
    dateDebut: { type: Date, default: Date.now },
    delai: { type: Number, required: true }, // days estimated
    dateFin: { type: Date },
    etat: { type: String, enum: ["en_cours", "terminee"], default: "en_cours" },
  },
  { timestamps: true }
);
reparationSchema.virtual("isOverdue").get(function () {
  if (!this.dateDebut || !this.delai) return false;
  const deadline = new Date(this.dateDebut);
  deadline.setDate(deadline.getDate() + this.delai);
  return new Date() > deadline && this.etat === "en_cours";
});
module.exports = mongoose.model("Reparation", reparationSchema);
