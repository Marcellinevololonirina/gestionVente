const { Pool } = require("pg");
require("dotenv").config();

const db = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

db.connect()
  .then(() => console.log("Connecté à la base de donnée PostgreSQL"))
  .catch(err => console.error("Erreur de connexion", err));

module.exports = db;
