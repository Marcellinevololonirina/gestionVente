const Fournisseur = require("../models/fournisseurModel");

exports.getAll = async (req, res) => {
    try {
        const data = await Fournisseur.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getById = async (req, res) => {
    try {
        const data = await Fournisseur.findById(req.params.id);
        res.json(data.rows[0]);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.create = async (req, res) => {
    try {
        const result = await Fournisseur.create(req.body);
        res.json({ message: "Fournisseur créé", fournisseur: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.update = async (req, res) => {
    try {
        await Fournisseur.update(req.params.id, req.body);
        res.json({ message: "Fournisseur modifié" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.delete = async (req, res) => {
    try {
        await Fournisseur.remove(req.params.id);
        res.json({ message: "Fournisseur supprimé" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
