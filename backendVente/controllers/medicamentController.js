const Medicament = require("../models/medicamentModel");

exports.getAll = async (req, res) => {
    try {
        const data = await Medicament.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getById = async (req, res) => {
    try {
        const data = await Medicament.findById(req.params.id);
        res.json(data.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.create = async (req, res) => {
    try {
        const result = await Medicament.create(req.body);
        res.json({ message: "Médicament créé", medicament: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.update = async (req, res) => {
    try {
        await Medicament.update(req.params.id, req.body);
        res.json({ message: "Médicament modifié" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.delete = async (req, res) => {
    try {
        await Medicament.remove(req.params.id);
        res.json({ message: "Médicament supprimé" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
