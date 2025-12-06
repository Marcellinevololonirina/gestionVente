const db = require("../config/db");

exports.findAll = () =>
    db.query("SELECT * FROM fournisseur ORDER BY nomfournisseur ASC");

exports.findById = (id) =>
    db.query("SELECT * FROM fournisseur WHERE idfournisseur=$1", [id]);

exports.create = (body) => {
    const sql =
        "INSERT INTO fournisseur (nomfournisseur, adressefournisseur, telephonefournisseur) VALUES ($1,$2,$3) RETURNING *";
    return db.query(sql, [
        body.nomfournisseur,
        body.adressefournisseur,
        body.telephonefournisseur,
    ]);
};

exports.update = (id, body) => {
    const sql =
        "UPDATE fournisseur SET nomfournisseur=$1, adressefournisseur=$2, telephonefournisseur=$3 WHERE idfournisseur=$4";
    return db.query(sql, [
        body.nomfournisseur,
        body.adressefournisseur,
        body.telephonefournisseur,
        id,
    ]);
};


exports.remove = (id) =>
    db.query("DELETE FROM fournisseur WHERE idfournisseur=$1", [id]);