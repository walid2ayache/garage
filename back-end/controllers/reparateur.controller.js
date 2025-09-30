const Reparateur = require("../models/Reparateur.model");

exports.createReparateur = async (req, res) => {
  try {
    const reparateur = new Reparateur(req.body);
    await reparateur.save();
    res.status(201).json(reparateur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getReparateurs = async (req, res) => {
  try {
    const { nom, specialite } = req.query;
    let filter = {};
    if (nom) filter.nom = new RegExp(nom, "i");
    if (specialite) filter.specialite = new RegExp(specialite, "i");

    const reparateurs = await Reparateur.find(filter);
    res.json(reparateurs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getReparateurById = async (req, res) => {
  try {
    const reparateur = await Reparateur.findById(req.params.id);
    if (!reparateur)
      return res.status(404).json({ message: "Reparateur not found" });
    res.json(reparateur);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateReparateur = async (req, res) => {
  try {
    const reparateur = await Reparateur.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );
    if (!reparateur)
      return res.status(404).json({ message: "Reparateur not found" });
    res.json(reparateur);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.deleteReparateur = async (req, res) => {
  try {
    const reparateur = await Reparateur.findByIdAndDelete(req.params.id);
    if (!reparateur)
      return res.status(404).json({ message: "Reparateur not found" });
    res.json({ message: "Reparateur deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
