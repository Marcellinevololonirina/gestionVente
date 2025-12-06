const db = require("../config/db");

exports.findAll = () =>
    db.query("SELECT * FROM client ORDER BY nomclient ASC");

exports.findById = (id) =>
    db.query("SELECT * FROM client WHERE idclient=$1",
        [id]);
exports.create = (body) => {
    const sql = "INSERT INTO client (nomclient, prenomsclient, adresseclient, telephoneclient) VALUES ($1,$2,$3,$4)";
    return
    db.query(sql,
        [body.nomclient,
        body.prenomsclient,
        body.adresseclient,
        body.telephoneclient
        ]);
};
exports.update = (id, body) => {
    const sql = "UPDATE client SET nomclient=$1, prenomsclient=$2, adresseclient=$3, telephoneclient=$4 WHERE idclient=$5";
    return
    db.query(sql,
        [body.nomclient,
        body.prenomsclient,
        body.adresseclient,
        body.telephoneclient,
            id
        ]);
};
