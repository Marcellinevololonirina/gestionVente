const db = require("../config/db");

exports.findAll = () =>
    db.query(
        `SELECT v.*, c.nomclient, m.designationmedicament 
     FROM vente v
     JOIN client c ON v.idclient = c.idclient
     JOIN medicament m ON v.idmedicament = m.idmedicament
     ORDER BY idvente DESC`
    );

exports.findById = (id) =>
    db.query("SELECT * FROM vente WHERE idvente=$1", [id]);

exports.create = (body) => {
    const sql =
        "INSERT INTO vente (idclient, idmedicament, quantitevendue, montanttotal, datevente) VALUES ($1,$2,$3,$4,$5) RETURNING *";
    return db.query(sql, [
        body.idclient,
        body.idmedicament,
        body.quantitevendue,
        body.montanttotal,
        body.datevente,
    ]);
};

exports.remove = (id) =>
    db.query("DELETE FROM vente WHERE idvente=$1", [id]);
