const db = require("../config/db");

//findAll
exports.findAll = () =>
    db.query(`
        SELECT e.*,
               m.nom AS nom_medicament,
               f.nom AS nom_fournisseur
        FROM entrees e
        LEFT JOIN medicaments m ON e.id_medicament = m.id
        LEFT JOIN fournisseurs f ON e.id_fournisseur = f.id
        ORDER BY e.id DESC
    `);

//findById
exports.findById = (id) =>
    db.query("SELECT * FROM entrees WHERE id = $1", [id]);

//create
exports.create = async (data) => {
    const client = await db.connect();
    try {
        await client.query("BEGIN");

        const insertEntree = `
            INSERT INTO entrees
            (id_medicament, id_fournisseur, quantite, prix_achat, date_entree)
            VALUES ($1,$2,$3,$4,$5)
            RETURNING *
        `;

        const entree = await client.query(insertEntree, [
            data.id_medicament,
            data.id_fournisseur || null,
            data.quantite,
            data.prix_achat,
            data.date_entree || new Date()
        ]);

        //  MAJ STOCK
        await client.query(
            "UPDATE medicaments SET stock = stock + $1 WHERE id = $2",
            [data.quantite, data.id_medicament]
        );

        await client.query("COMMIT");
        return entree;
    } catch (err) {
        await client.query("ROLLBACK");
        throw err;
    } finally {
        client.release();
    }
};


//update
exports.update = (id, body) => {
    const sql = `
        UPDATE entrees
        SET id_medicament=$1,
            id_fournisseur=$2,
            quantite=$3,
            prix_achat=$4,
            date_entree=$5
        WHERE id=$6
        RETURNING *
    `;
    return db.query(sql, [
        body.id_medicament,
        body.id_fournisseur || null,
        body.quantite,
        body.prix_achat,
        body.date_entree,
        id
    ]);
};

//delete
exports.remove = async (id) => {
    const client = await db.connect();
    try {
        await client.query("BEGIN");

        const entree = await client.query(
            "SELECT * FROM entrees WHERE id = $1",
            [id]
        );

        if (entree.rows.length === 0) throw new Error("Entrée inexistante");

        const { quantite, id_medicament } = entree.rows[0];

        await client.query("DELETE FROM entrees WHERE id = $1", [id]);

        await client.query(
            "UPDATE medicaments SET stock = stock - $1 WHERE id = $2",
            [quantite, id_medicament]
        );

        await client.query("COMMIT");
    } catch (err) {
        await client.query("ROLLBACK");
        throw err;
    } finally {
        client.release();
    }
};