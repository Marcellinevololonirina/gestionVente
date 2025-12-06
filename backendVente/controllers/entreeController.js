const Entree = require("../models/entreeModel");

exports.getAll = async (req, res) => {
    try {
        const data = await Entree.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getById = async (req, res) => {
    try {
        const data = await Entree.findById(req.params.id);
        res.json(data.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.create = async (req, res) => {
    try {
        const result = await Entree.create(req.body);
        res.json({ message: "Entrée enregistrée", entree: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.delete = async (req, res) => {
    try {
        await Entree.remove(req.params.id);
        res.json({ message: "Entrée supprimée" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};