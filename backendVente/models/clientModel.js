const db = require("../config/db");

// Récupérer tous les clients
exports.findAll = () => {
    return db.query("SELECT * FROM clients ORDER BY nom ASC");
};

// Récupérer un client par id
exports.findById = (id) => {
    return db.query("SELECT * FROM clients WHERE id = $1", [id]);
};

// Créer un client
exports.create = (body) => {
    const sql = `
        INSERT INTO clients (nom, adresse, telephone)
        VALUES ($1, $2, $3)
        RETURNING *
    `;
    return db.query(sql, [
        body.nom,
        body.adresse || null,
        body.telephone || null
    ]);
};

// Mettre à jour un client
exports.update = (id, body) => {
    const sql = `
        UPDATE clients
        SET nom = $1,
            adresse = $2,
            telephone = $3
        WHERE id = $4
        RETURNING *
    `;
    return db.query(sql, [
        body.nom,
        body.adresse || null,
        body.telephone || null,
        id
    ]);
};

// Supprimer un client
exports.delete = (id) => {
    return db.query("DELETE FROM clients WHERE id = $1", [id]);
};
