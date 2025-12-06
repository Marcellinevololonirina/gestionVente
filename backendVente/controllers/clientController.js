const Client = require("../models/clientModel");

exports.getAllClients = async (req, res) => {
    try {
        const data = await Client.findAll();
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getClientById = async (req, res) => {
    try {
        const data = await Client.findById(req.params.idclient);
        res.json(data.rows);
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.createClient = async (req, res) => {
    try {
        const result = await Client.create(req.body);
        res.json({ message: "Client créé", client: result.rows[0] });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.updateClient = async (req, res) => {
    try {
        await Client.update(req.params.idclient, req.body);
        res.json({ message: "Client modifié" });
    } catch (err) {
        res.status(500).json({ message: "Erreur serveur" });
    }
};
