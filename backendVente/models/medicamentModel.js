const db = require("../config/db");

exports.findAll = () =>
    db.query("SELECT * FROM medicament ORDER BY designationmedicament ASC");

exports.findById = (id) =>
    db.query("SELECT * FROM medicament WHERE idmedicament=$1", [id]);

exports.create = (body) => {
    const sql =
        "INSERT INTO medicament (designationmedicament, quantitemedicament, prixunitaire) VALUES ($1,$2,$3) RETURNING *";
    return db.query(sql, [
        body.designationmedicament,
        body.quantitemedicament,
        body.prixunitaire,
    ]);
};

exports.update = (id, body) => {
    const sql =
        "UPDATE medicament SET designationmedicament=$1, quantitemedicament=$2, prixunitaire=$3 WHERE idmedicament=$4";
    return db.query(sql, [
        body.designationmedicament,
        body.quantitemedicament,
        body.prixunitaire,
        id,
    ]);
};

exports.remove = (id) =>
    db.query("DELETE FROM medicament WHERE idmedicament=$1", [id]);
