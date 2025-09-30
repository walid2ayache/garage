const Conducteur = require("../models/Conducteur.model");
const Voiture = require("../models/Voiture.model");

// Créer un conducteur
exports.createConducteur = async (req, res) => {
  try {
    const conducteur = new Conducteur(req.body);
    await conducteur.save();
    res.status(201).json(conducteur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getConducteurs = async (req, res) => {
  try {
    const { nom, prenom } = req.query;
    let filter = {};
    if (nom) filter.nom = new RegExp(nom, "i");
    if (prenom) filter.prenom = new RegExp(prenom, "i");

    // 👇 populate voitures to get matricule + marque
    const conducteurs = await Conducteur.find(filter).populate(
      "voitures",
      "matricule marque"
    );

    res.json(conducteurs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Récupérer un conducteur par ID (avec ses voitures)
exports.getConducteurById = async (req, res) => {
  try {
    const conducteur = await Conducteur.findById(req.params.id).populate(
      "voitures",
      "matricule marque"
    );

    if (!conducteur)
      return res.status(404).json({ message: "Conducteur not found" });

    res.json(conducteur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mettre à jour un conducteur
exports.updateConducteur = async (req, res) => {
  try {
    const conducteur = await Conducteur.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    ).populate("voitures", "matricule marque"); // ✅ garder la cohérence

    if (!conducteur)
      return res.status(404).json({ message: "Conducteur not found" });

    res.json(conducteur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Supprimer un conducteur
exports.deleteConducteur = async (req, res) => {
  try {
    const conducteur = await Conducteur.findByIdAndDelete(req.params.id);
    if (!conducteur)
      return res.status(404).json({ message: "Conducteur not found" });

    res.json({ message: "Conducteur deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Assigner des voitures à un conducteur
exports.assignVoitures = async (req, res) => {
  try {
    const { conducteurId } = req.params;
    const { voitures } = req.body; // array of voiture IDs

    const conducteur = await Conducteur.findByIdAndUpdate(
      conducteurId,
      { $addToSet: { voitures: { $each: voitures } } },
      { new: true }
    ).populate("voitures", "matricule marque"); // ✅ populate après assignation

    if (!conducteur)
      return res.status(404).json({ error: "Conducteur not found" });

    await Voiture.updateMany(
      { _id: { $in: voitures } },
      { $addToSet: { conducteurs: conducteurId } }
    );

    res.json(conducteur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
