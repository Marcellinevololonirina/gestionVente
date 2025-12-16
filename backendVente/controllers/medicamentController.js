const Medicament = require("../models/medicamentModel");

exports.getAll = async (req, res) => {
    try {
        const result = await Medicament.findAll();
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getById = async (req, res) => {
    try {
        const result = await Medicament.findById(req.params.id);
        if (result.rows.length === 0)
            return res.status(404).json({ message: "Médicament non trouvé" });

        res.json(result.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.create = async (req, res) => {
    try {
        const result = await Medicament.create(req.body);
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.update = async (req, res) => {
    try {
        const result = await Medicament.update(req.params.id, req.body);
        res.json(result.rows[0]);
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