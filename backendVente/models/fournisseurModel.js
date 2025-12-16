const db = require("../config/db");

exports.findAll = () => {
    return db.query("SELECT * FROM fournisseurs ORDER BY nom ASC");
};

exports.findById = (id) => {
    return db.query("SELECT * FROM fournisseurs WHERE id = $1", [id]);
};

exports.create = (body) => {
    const sql = `
    INSERT INTO fournisseurs (nom, adresse, telephone)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
    return db.query(sql, [
        body.nom,
        body.adresse || null,
        body.telephone || null,
    ]);
};

exports.update = (id, body) => {
    const sql = `
    UPDATE fournisseurs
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
        id,
    ]);
};

exports.remove = (id) => {
    return db.query("DELETE FROM fournisseurs WHERE id = $1", [id]);
};
