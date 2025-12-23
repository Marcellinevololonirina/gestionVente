//a_korY@çoahé*
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

// Routes publiques
app.use("/auth", require("./routes/auth.routes"));

const fournisseurRoutes = require("./routes/fournisseurRoutes");
const medicamentRoutes = require("./routes/medicamentRoutes");
const entreeRoutes = require("./routes/entreeRoutes");


// Routes sécurisées
app.use("/client", require("./routes/clientRoutes"));
app.use("/fournisseurs", fournisseurRoutes);
app.use("/medicaments", medicamentRoutes);
app.use("/vente", require("./routes/venteRoutes"));
app.use("/entrees", entreeRoutes);




const PORT = process.env.PORT || 8081;
app.listen(PORT, () => console.log(`Serveur lancé sur le port ${PORT}`));
