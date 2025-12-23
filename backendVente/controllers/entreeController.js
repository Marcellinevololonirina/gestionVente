const Entree = require("../models/entreeModel");

//findAll
exports.getAll = async (req, res) => {
    try {
        const data = await Entree.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
//exports.getAll = async (req, res) => {
//  const data = await Entree.findAll();
//  res.json(data.rows);
//};


//findById
exports.getById = async (req, res) => {
    const data = await Entree.findById(req.params.id);
    if (data.rows.length === 0) {
        return res.status(404).json({ message: "Entrée non trouvée" });
    }
    res.json(data.rows[0]);
};

//create
exports.create = async (req, res) => {
    try {
        const result = await Entree.create(req.body);
        res.json({ message: "Entrée enregistrée", entree: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};


//update
exports.update = async (req, res) => {
    const result = await Entree.update(req.params.id, req.body);
    res.json(result.rows[0]);
};

//delete
exports.delete = async (req, res) => {
    try {
        await Entree.remove(req.params.id);
        res.json({ message: "Entrée supprimée" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
