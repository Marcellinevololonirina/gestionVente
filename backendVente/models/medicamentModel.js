const db = require("../config/db");

exports.findAll = () => {
    return db.query(`
    SELECT 
      m.id,
      m.nom,
      m.description,
      m.stock,
      m.prix,
      m.id_fournisseur,
      f.nom AS fournisseur
    FROM medicaments m
    LEFT JOIN fournisseurs f ON f.id = m.id_fournisseur
    ORDER BY m.nom ASC
  `);
};

exports.findById = (id) => {
    return db.query(
        "SELECT * FROM medicaments WHERE id = $1",
        [id]
    );
};

exports.create = (body) => {
    const sql = `
    INSERT INTO medicaments (nom, description, stock, prix, id_fournisseur)
    VALUES ($1, $2, $3, $4, $5)
    RETURNING *
  `;
    return db.query(sql, [
        body.nom,
        body.description || null,
        body.stock || 0,
        body.prix,
        body.id_fournisseur || null,
    ]);
};

exports.update = (id, body) => {
    const sql = `
    UPDATE medicaments
    SET nom = $1,
        description = $2,
        stock = $3,
        prix = $4,
        id_fournisseur = $5
    WHERE id = $6
    RETURNING *
  `;
    return db.query(sql, [
        body.nom,
        body.description || null,
        body.stock || 0,
        body.prix,
        body.id_fournisseur || null,
        id,
    ]);
};

exports.remove = (id) => {
    return db.query(
        "DELETE FROM medicaments WHERE id = $1",
        [id]
    );
};