const db = require("../config/db");

exports.findAll = () =>
    db.query(
        `SELECT e.*, f.nomfournisseur, m.designationmedicament
     FROM entree e
     JOIN fournisseur f ON e.idfournisseur = f.idfournisseur
     JOIN medicament m ON e.idmedicament = m.idmedicament
     ORDER BY identree DESC`
    );

exports.findById = (id) =>
    db.query("SELECT * FROM entree WHERE identree=$1", [id]);

exports.create = (body) => {
    const sql =
        "INSERT INTO entree (idfournisseur, idmedicament, quantiteentree, dateentree) VALUES ($1,$2,$3,$4) RETURNING *";
    return db.query(sql, [
        body.idfournisseur,
        body.idmedicament,
        body.quantiteentree,
        body.dateentree,
    ]);
};

exports.remove = (id) =>
    db.query("DELETE FROM entree WHERE identree=$1", [id]);
