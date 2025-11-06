const express = require("express");
const app = express();
const cors = require("cors");
const Pool = require("pg").Pool;
app.use(express.json());
app.use(cors());
const PORT = 8081;
require("dotenv").config();

//connexion au base de donnée
const db = new Pool({
  user: "postgres",
  host: "localhost",
  database: "gestionvente_medicament",
  password: "root",
  port: "5432",
});

//connexion à la base de données
db.connect(function (error) {
  if (error) {
    console.log("nom connecté");
  } else {
    console.log("connecté");
  }
});

//verifier le port
app.listen(8081, function (error) {
  if (error) {
    console.log("Port pas ok");
  } else {
    console.log("Port ok");
  }
});

//session pour login
app.get("/login", (req, res) => {
  if (req.session.username) {
    return res.json({ valid: true, username: req.session.username });
  } else {
    return res.json({ valid: false });
  }
});

//login
app.post("/login", (req, res) => {
  const sql = "SELECT * FROM users WHERE username= $1 AND password=$2";
  db.query(sql, [req.body.username, req.body.password], (err, result) => {
    if (err) {
      return res.json(err);
    }
    if (result.rows.length > 0) {
      req.session.username = result.rows[0].username;
      return res.json({
        Login: true,
        username: req.session.username,
      });
    } else {
      return res.json({ Login: false });
    }
  });
});
/*------------------------------------------------------clients----------------------------------------- */
//affichage clients
app.get("/client/liste", (req, res) => {
  const sql = "SELECT * FROM client ORDER BY nomclient ASC";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Erreur de serveur!" });
    return res.json(result.rows);
  });
});

//ajouter clients
app.post("/client/create", (req, res) => {
  const sql =
    "INSERT INTO client (nomclient,prenomsclient,adresseclient,telephoneclient) VALUES ($1,$2,$3,$4)";
  const values = [
    req.body.nomclient,
    req.body.prenomsclient,
    req.body.adresseclient,
    req.body.telephoneclient,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    return res.status(200).json(result);
  });
});

//modifier client
app.put("/client/edit/:idclient", (req, res) => {
  const numClient = req.params.idclient;
  const val = [
    req.body.nomclient,
    req.body.prenomsclient,
    req.body.adresseclient,
    req.body.telephoneclient,
    req.body.historiquecommade,
    numClient,
  ];
  const sql =
    "UPDATE client SET nomclient=$1,prenomsclient=$2,adresseclient=$3,telephoneclient=$4,historiquecommade=$5 WHERE idclient=$6";

  db.query(sql, val, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

//affichage client where id_client
app.get("/afficheClient/:idclient", (req, res) => {
  const sql = "SELECT * FROM client WHERE idclient=$1";
  const idclient = req.params.idclient;
  // console.log(id_produit);
  db.query(sql, [idclient], (err, result) => {
    // if(err) return res.json(err)
    if (err) {
      console.error(err);
      return res.status(500).json({ err });
    }
    //if(err) return res.json({Message:"Erreur de serveur!"})
    return res.json(result.rows);
  });
});

/*---------------------------------FOURNISSEUR--------------------------------------------------*/
//affichage liste fournisseur
app.get("/fournisseur/liste", (req, res) => {
  const sql = "SELECT * FROM fournisseur ORDER BY nomfournisseur ASC";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Erreur de serveur!" });
    return res.json(result.rows);
  });
});

//ajouter fournisseur
app.post("/fournisseur/create", (req, res) => {
  const sql =
    "INSERT INTO fournisseur (nomfournisseur,prenomsfournisseur,adressefournisseur,telephonefournisseur) VALUES ($1,$2,$3,$4)";
  const values = [
    req.body.nomfournisseur,
    req.body.prenomsfournisseur,
    req.body.adressefournisseur,
    req.body.telephonefournisseur,
  ];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    return res.status(200).json(result);
  });
});

//modifier fournisseur
app.put("/fournisseur/edit/:idfournisseur", (req, res) => {
  const numfournisseur = req.params.idfournisseur;
  const val = [
    req.body.nomfournisseur,
    req.body.prenomsfournisseur,
    req.body.adressefournisseur,
    req.body.telephonefournisseur,
    numfournisseur,
  ];
  const sql =
    "UPDATE fournisseur SET nomfournisseur=$1,prenomsfournisseur=$2,adressefournisseur=$3,telephonefournisseur=$4 WHERE idfournisseur=$5";
  db.query(sql, val, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

//affichage fournisseur where id_fournisseur
app.get("/afficheFournisseur/:idfournisseur", (req, res) => {
  const sql = "SELECT * FROM fournisseur WHERE idfournisseur=$1";
  const idfournisseur = req.params.idfournisseur;
  db.query(sql, [idfournisseur], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ err });
    }
    return res.json(result.rows);
  });
});

//supprimé fournisseur
app.delete("/fournisseur/delete/:idfournisseur", (req, res) => {
  const sql = "DELETE FROM fournisseur WHERE idfournisseur=$1";
  const idfournisseur = req.params.idfournisseur;
  db.query(sql, [idfournisseur], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    // return res.json({err})
    return res.status(200).json(result);
  });
});

/*-----------------------------------------medicaments------------------------------------- */

//affichage medicament
app.get("/med/liste", (req, res) => {
  const sql = "SELECT * FROM medicament ORDER BY id_med ASC";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Erreur de serveur!" });
    return res.json(result.rows);
  });
});

//supprimer des medicament
app.delete("/med/delete/:id_med", (req, res) => {
  const sql = "DELETE FROM medicament WHERE id_med=$1";
  const id_med = req.params.id_med;
  db.query(sql, [id_med], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    // return res.json({err})
    return res.status(200).json(result);
  });
});

//selection idfournisseur+nomcomplet
app.get("/fournisse", (req, resfou) => {
  const sql = "SELECT idfournisseur AS fourniss FROM fournisseur";
  db.query(sql, (err, result) => {
    if (err) return resfou.json({ Message: "Erreur de serveur!" });
    return resfou.json(result.rows);
  });
});

//selectionner le categorie
app.get("/categorie", (req, rescate) => {
  const sql = "SELECT nom_categorie AS categ FROM categorie";
  db.query(sql, (err, result) => {
    if (err) return rescate.json({ Message: "Erreur de serveur!" });
    return rescate.json(result.rows);
  });
});

// add medicament
app.post("/med/create", (req, res) => {
  const sql =
    "INSERT INTO medicament (id_med, design_med, description, pu, qte_stock, date_prod, date_exp,fournisseur_id, code_cat) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)";
  const values = [
    req.body.id_med,
    req.body.design_med,
    req.body.description,
    req.body.pu,
    req.body.qte_stock,
    req.body.date_prod,
    req.body.date_exp,
    req.body.fournisseur_id,
    req.body.code_cat,
  ];
  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Erreur de serveur");
    }
    return res
      .status(201)
      .json({ message: "Insertion ok", medicament: result.rows[0] });
  });
});

//affichage med where id_med
app.get("/afficheMed/:id_med", (req, res) => {
  const sql = "SELECT * FROM medicament WHERE id_med=$1";
  const id_med = req.params.id_med;
  db.query(sql, [id_med], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ err });
    }
    return res.json(result.rows);
  });
});

//modifier medicament
app.put("/med/modif/:id_med", (req, res) => {
  const nummed = req.params.id_med;
  const val = [
    req.body.design_med,
    req.body.description,
    req.body.pu,
    req.body.qte_stock,
    req.body.date_prod,
    req.body.date_exp,
    req.body.fournisseur_id,
    req.body.code_cat,
    nummed,
  ];
  const sql =
    "UPDATE medicament SET design_med=$1,description=$2,pu=$3,qte_stock=$4 ,date_prod=$5,date_exp=$6,fournisseur_id=$7,code_cat=$8 WHERE id_med=$9";
  db.query(sql, val, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

/*-------------------------------------------------------vente--------------------------------------------------- */
//affichage liste vente
app.get("/vente/liste", (req, res) => {
  // const sql = "SELECT * FROM vente ORDER BY nom_client ASC";
  const sql =
    "SELECT nom_client,designation,qte_acheter,pu_med,(qte_acheter * pu_med)as montant_total,date_vente FROM vente ORDER BY nom_client ASC";

  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Erreur de serveur!" });
    return res.json(result.rows);
  });
});

//selection nom + prenom_client
app.get("/client/nom", (req, rescli) => {
  const sql = "SELECT CONCAT(nomclient,' ',prenomsclient) AS clien FROM client";
  db.query(sql, (err, result) => {
    if (err) return rescli.json({ Message: "Erreur de serveur!" });
    return rescli.json(result.rows);
  });
});

//selection id_med + design_med
app.get("/medicament/design", (req, resdes) => {
  const sql = "SELECT CONCAT(id_med,' ',design_med) AS med FROM medicament";
  db.query(sql, (err, result) => {
    if (err) return resdes.json({ Message: "Erreur de serveur!" });
    return resdes.json(result.rows);
  });
});

//selection de pu* quantites
// app.get("/vente/montant", (req, resmont) => {
//   const sql = "SELECT (pu_med * quantite) AS mont FROM vente";
//   // const sql = "SELECT CONCAT(id_produit,' ',design) AS prod FROM produit";
//   db.query(sql, (err, result) => {
//     if (err) return resmont.json({ Message: "Erreur de serveur!" });
//     return resmont.json(result.rows);
//   });
// });

//ajouter une vente
app.post("/vente/create", (req, res) => {
  const values = [
    req.body.nom_client,
    req.body.designation,
    req.body.qte_acheter,
    req.body.pu_med,
    req.body.montant_total,
    req.body.date_vente,
  ];

  const d = req.body.designation;
  let regex = /^[0-9]+ /;
  let nombre = d.match(regex);
  if (!nombre) {
    return res.status(400).json("Erreur de format pour designmed");
  }
  const chiffre = nombre[0].trim(); // Use trim() to remove any whitespace
  console.log(chiffre);

  // Selection de quantite du produit
  const sqlQuantite = "SELECT qte_stock FROM medicament WHERE id_med = $1";
  db.query(sqlQuantite, [chiffre], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Erreur de serveur");
    }
    if (result.rows.length === 0) {
      return res.status(404).json("Medicament non trouvé");
    }

    const quantiteP = result.rows[0].qte_stock;
    const qte = parseInt(req.body.qte_acheter);
    if (quantiteP > qte) {
      const sql =
        "INSERT INTO vente (nom_client, designation, qte_acheter, pu_med,montant_total,date_vente) VALUES ($1, $2, $3, $4, $5, $6)";
      db.query(sql, values, (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json("Erreur de serveur");
        }
        const nouvelleQuantite = quantiteP - qte; // should use quantite

        // Mise a jour de la quantite du produit
        const sqlUpdateMed =
          "UPDATE medicament SET qte_stock = $1 WHERE id_med = $2";
        db.query(sqlUpdateMed, [nouvelleQuantite, chiffre], (err, result) => {
          if (err) {
            console.error(err);
            return res.status(500).json("Erreur de serveur");
          }
          return res.json(result);
        });
      });
    } else {
      console.log("Medicament insuffisant pour la vente");
      res.json({ insuf: true });
    }

    // // Selection de quantite du produit
    // const sqlQuantite = "SELECT quantite FROM produit WHERE id_produit = $1";
    // pool.query(sqlQuantite, [chiffre], (err, result) => {
    //     if (err) {
    //         console.error(err);
    //         return res.status(500).json("Erreur de serveur");
    //     }
    //     if (result.rows.length === 0) {
    //         return res.status(404).json("Produit non trouve");
    //     }

    //     const quantiteP = result.rows[0].quantite;
    //     const qte = parseInt(req.body.quantite_sortie);
    //     if (quantiteP < qte) {
    //         console.log("produit insuffisant pour la sortie");
    //     }
  });
});

//modifier une vente
app.put("/vente/edit/:id_vente", (req, res) => {
  const numVente = req.params.id_vente;
  const val = [
    req.body.nom_client,
    req.body.designation,
    req.body.qte_acheter,
    req.body.pu_med,
    req.body.montant_total,
    req.body.date_vente,
    numVente,
  ];
  const sql =
    "UPDATE vente SET nom_client=$1,designation=$2,qte_acheter=$3,pu_med=$4,montant_total=$5,date_vente=$6 WHERE id_vente=$7";

  db.query(sql, val, (err, result) => {
    if (err) return res.json(err);
    return res.json(result);
  });
});

//affichage vente where id_vente
app.get("/afficheVente/:id_vente", (req, res) => {
  const sql = "SELECT * FROM vente WHERE id_vente=$1";
  const id_vente = req.params.id_vente;
  db.query(sql, [id_vente], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ err });
    }
    return res.json(result.rows);
  });
});

//supprimer des vente
app.delete("/vente/delete/:id_vente", (req, res) => {
  const sql = "DELETE FROM vente WHERE id_vente=$1";
  const id = req.params.id_vente;
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    return res.status(200).json(result);
  });
});

/*-------------------------------------------------------entree--------------------*/
//selectionner l'idmed
app.get("/medica", (req, resmed) => {
  const sql = "SELECT id_med AS medi FROM medicament";
  db.query(sql, (err, result) => {
    if (err) return resmed.json({ Message: "Erreur de serveur!" });
    return resmed.json(result.rows);
  });
});

/*-------------------------------------------------------entree--------------------*/
//selectionner l'idmed
app.get("/entree/liste", (req, res) => {
  const sql = "SELECT * FROM entree";
  db.query(sql, (err, result) => {
    if (err) return res.json({ Message: "Erreur de serveur!" });
    return res.json(result.rows);
  });
});

// //ajout entree
app.post("/entree/add", (req, res) => {
  const sql = `
      INSERT INTO entree (
          idmedicament, designation_med, description_med, prix_med,
          qte_entree, date_production, date_expiration, fournisseur_id,
          code_cat, date_entree
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `;
  const values = [
    req.body.idmedicament,
    req.body.designation_med,
    req.body.description_med,
    req.body.prix_med,
    req.body.qte_entree,
    req.body.date_production,
    req.body.date_expiration,
    req.body.fournisseur_id,
    req.body.code_cat,
    req.body.date_entree,
  ];

  const d = req.body.designation_med;
  let regex = /^[0-9]+/; // Regex pour capturer les chiffres au début
  let nombre = d.match(regex);

  if (!nombre) {
    return res.status(400).json("Erreur: désignation invalide");
  }

  const chiffre = nombre[0];

  db.query(sql, values, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("Erreur de serveur");
    }

    const sqlQuantite = "SELECT qte_stock FROM medicament WHERE id_med=$1";
    db.query(sqlQuantite, [chiffre], (err, result) => {
      if (err) {
        console.error(err);
        return res.status(500).json("Erreur de serveur");
      }
      if (result.rows.length === 0) {
        return res.status(404).json("Produit non trouvé");
      }

      const quantiteP = result.rows[0].qte_stock;
      const nouvelleQuantite = quantiteP + parseInt(req.body.qte_entree, 10);

      const sqlUpdateProd =
        "UPDATE medicament SET qte_stock=$1 WHERE id_med=$2";
      db.query(sqlUpdateProd, [nouvelleQuantite, chiffre], (err, result) => {
        if (err) {
          console.error(err);
          return res.status(500).json("Erreur de serveur");
        }
        return res.json({
          message: "Entrée ajoutée et quantité mise à jour",
          nouvelleQuantite,
        });
      });
    });
  });
});

//supprimer entree
app.delete("/entree/delete/:id_entree", (req, res) => {
  const sql = "DELETE FROM entree WHERE id_entree=$1";
  const id = req.params.id_entree;
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json("erreur de serveur");
    }
    // return res.json({err})
    return res.status(200).json(result);
  });
});
