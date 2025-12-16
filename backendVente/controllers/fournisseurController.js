const Fournisseur = require("../models/fournisseurModel");

exports.getAll = async (req, res) => {
  try {
    const result = await Fournisseur.findAll();
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.getById = async (req, res) => {
  try {
    const result = await Fournisseur.findById(req.params.id);
    if (result.rows.length === 0)
      return res.status(404).json({ message: "Fournisseur non trouvé" });

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.create = async (req, res) => {
  try {
    const result = await Fournisseur.create(req.body);
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.update = async (req, res) => {
  try {
    const result = await Fournisseur.update(req.params.id, req.body);
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

exports.delete = async (req, res) => {
  try {
    await Fournisseur.remove(req.params.id);
    res.json({ message: "Fournisseur supprimé" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};
