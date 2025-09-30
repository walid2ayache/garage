const Voiture = require("../models/Voiture.model");
const Conducteur = require("../models/Conducteur.model");
const Service = require("../models/Service.model");

// CREATE voiture
exports.createVoiture = async (req, res) => {
  try {
    const voiture = new Voiture(req.body);
    await voiture.save();

    // Sync conducteurs if provided
    if (req.body.conducteurs && req.body.conducteurs.length > 0) {
      await Conducteur.updateMany(
        { _id: { $in: req.body.conducteurs } },
        { $addToSet: { voitures: voiture._id } }
      );
    }

    // ✅ re-fetch with populate so frontend sees service/conducteurs names
    const savedVoiture = await Voiture.findById(voiture._id)
      .populate("service", "name")
      .populate("conducteurs", "name permis phone");

    res.status(201).json(savedVoiture);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// ASSIGN conducteur(s) to voiture
exports.assignConducteurs = async (req, res) => {
  try {
    const { voitureId } = req.params;
    const { conducteurs } = req.body;

    const voiture = await Voiture.findByIdAndUpdate(
      voitureId,
      { $addToSet: { conducteurs: { $each: conducteurs } } },
      { new: true }
    )
      .populate("service", "name")
      .populate("conducteurs", "name permis phone");

    if (!voiture) return res.status(404).json({ error: "Voiture not found" });

    await Conducteur.updateMany(
      { _id: { $in: conducteurs } },
      { $addToSet: { voitures: voitureId } }
    );

    res.json(voiture);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// READ ALL
exports.getVoitures = async (req, res) => {
  try {
    const { etat, marque, conducteur, serviceName } = req.query;
    let filter = {};

    if (etat) filter.etat = etat;
    if (marque) filter.marque = new RegExp(marque, "i"); // ✅ partial search
    if (conducteur) filter.conducteurs = conducteur;

    if (serviceName) {
      const service = await Service.findOne({
        name: new RegExp(serviceName, "i"),
      });
      if (service) filter.service = service._id;
      else return res.json([]);
    }

    const voitures = await Voiture.find(filter)
      .populate("service", "name")
      .populate("conducteurs", "name permis phone");

    res.json(voitures);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ ONE
exports.getVoitureById = async (req, res) => {
  try {
    const voiture = await Voiture.findById(req.params.id)
      .populate("service", "name")
      .populate("conducteurs", "name permis phone");

    if (!voiture) return res.status(404).json({ message: "Voiture not found" });
    res.json(voiture);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateVoiture = async (req, res) => {
  try {
    const voiture = await Voiture.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate("service", "name")
      .populate("conducteurs", "name permis phone");

    if (!voiture) return res.status(404).json({ message: "Voiture not found" });
    res.json(voiture);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE
exports.deleteVoiture = async (req, res) => {
  try {
    const voiture = await Voiture.findByIdAndDelete(req.params.id);
    if (!voiture) return res.status(404).json({ message: "Voiture not found" });

    await Conducteur.updateMany(
      { voitures: voiture._id },
      { $pull: { voitures: voiture._id } }
    );

    res.json({ message: "Voiture deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
