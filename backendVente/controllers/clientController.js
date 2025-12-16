const Client = require("../models/clientModel");

exports.getAllClients = async (req, res) => {
    try {
        const result = await Client.findAll();
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.getClientById = async (req, res) => {
    try {
        const result = await Client.findById(req.params.id);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Client non trouvé" });
        }

        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.createClient = async (req, res) => {
    try {
        const result = await Client.create(req.body);
        res.status(201).json({ message: "Client créé", client: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.updateClient = async (req, res) => {
    try {
        const result = await Client.update(req.params.id, req.body);
        res.json({ message: "Client modifié", client: result.rows[0] });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

exports.deleteClient = async (req, res) => {
    try {
        await Client.delete(req.params.id);
        res.json({ message: "Client supprimé" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};
