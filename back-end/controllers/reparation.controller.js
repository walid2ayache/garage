const Notification = require("../models/Notification.model");
const Reparation = require("../models/Reparation.model");
const Voiture = require("../models/Voiture.model");
const Service = require("../models/Service.model");

// Create a new reparation
exports.createReparation = async (req, res) => {
  try {
    const { voiture, reparateur, description, delai } = req.body;

    // Validate input
    if (!voiture || !reparateur || !description || !delai) {
      return res.status(400).json({
        error: "voiture, reparateur, description and delai are required",
      });
    }

    const reparation = await Reparation.create({
      voiture,
      reparateur,
      description,
      delai,
    });

    const populated = await Reparation.findById(reparation._id)
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Get all reparations (with optional filters)
exports.getReparations = async (req, res) => {
  try {
    const {
      etat,
      reparateur,
      voiture,
      serviceName,
      dateMin,
      dateMax,
      delaiMin,
      delaiMax,
    } = req.query;

    const filter = {};

    // Handle etat filter
    if (etat) filter.etat = etat;

    // Handle reparateur filter
    if (reparateur) filter.reparateur = reparateur;

    // Handle voiture filter (matricule to ObjectId)
    if (voiture) {
      const voitureDoc = await Voiture.findOne({ matricule: voiture });
      if (voitureDoc) {
        filter.voiture = voitureDoc._id;
      } else {
        return res.json([]); // No matching voiture, return empty
      }
    }

    // Handle serviceName filter
    if (serviceName) {
      const serviceDoc = await Service.findOne({
        name: new RegExp(`^${serviceName}$`, "i"),
      });
      if (serviceDoc) {
        const voitures = await Voiture.find({ service: serviceDoc._id }).select(
          "_id"
        );
        filter.voiture = { $in: voitures.map((v) => v._id) };
      } else {
        return res.json([]); // No matching service, return empty
      }
    }

    // Handle date filters
    if (dateMin || dateMax) {
      filter.dateDebut = {};
      if (dateMin) filter.dateDebut.$gte = new Date(dateMin);
      if (dateMax) filter.dateDebut.$lte = new Date(dateMax);
    }

    // Handle delai filters
    if (delaiMin || delaiMax) {
      filter.delai = {};
      if (delaiMin) filter.delai.$gte = parseInt(delaiMin);
      if (delaiMax) filter.delai.$lte = parseInt(delaiMax);
    }

    const reparations = await Reparation.find(filter)
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    // Create notification for overdue reparations
    for (const rep of reparations) {
      if (rep.isOverdue) {
        const existingNotif = await Notification.findOne({
          type: "reparation_overdue",
          message: new RegExp(rep._id.toString()),
        });

        if (!existingNotif) {
          await Notification.create({
            type: "reparation_overdue",
            message: `La réparation ${rep._id} (${rep.voiture.matricule}) a dépassé le délai prévu.`,
          });
        }
      }
    }

    res.json(reparations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get a single reparation by ID
exports.getReparationById = async (req, res) => {
  try {
    const reparation = await Reparation.findById(req.params.id)
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    if (!reparation)
      return res.status(404).json({ error: "Reparation not found" });

    res.json(reparation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update a reparation
exports.updateReparation = async (req, res) => {
  try {
    const updates = req.body;

    const reparation = await Reparation.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    )
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    if (!reparation)
      return res.status(404).json({ error: "Reparation not found" });

    res.json(reparation);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete a reparation
exports.deleteReparation = async (req, res) => {
  try {
    const reparation = await Reparation.findByIdAndDelete(req.params.id);

    if (!reparation)
      return res.status(404).json({ error: "Reparation not found" });

    res.json({ message: "Reparation deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark a reparation as finished
exports.finishReparation = async (req, res) => {
  try {
    const reparation = await Reparation.findOneAndUpdate(
      { _id: req.params.id, etat: "en_cours" },
      { etat: "terminee", dateFin: new Date() },
      { new: true }
    )
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    if (!reparation) {
      return res
        .status(404)
        .json({ error: "Reparation not found or not en_cours" });
    }

    res.json({ message: "Reparation finished successfully", reparation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Mark a reparation as stopped
exports.stopReparation = async (req, res) => {
  try {
    const reparation = await Reparation.findOneAndUpdate(
      { _id: req.params.id, etat: "en_cours" },
      { etat: "stopped" },
      { new: true }
    )
      .populate({
        path: "voiture",
        select: "matricule marque service",
        populate: { path: "service", select: "name" },
      })
      .populate("reparateur", "nom prenom");

    if (!reparation) {
      return res
        .status(404)
        .json({ error: "Reparation not found or not en_cours" });
    }

    res.json({ message: "Reparation stopped successfully", reparation });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
