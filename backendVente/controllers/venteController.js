const Vente = require("../models/venteModel");

exports.getAll = async (req, res) => {
    try {
        const data = await Vente.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getById = async (req, res) => {
    try {
        const data = await Vente.findById(req.params.id);
        res.json(data.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.create = async (req, res) => {
    try {
        const result = await Vente.create(req.body);
        res.json({ message: "Vente enregistrée", vente: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.delete = async (req, res) => {
    try {
        await Vente.remove(req.params.id);
        res.json({ message: "Vente supprimée" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
