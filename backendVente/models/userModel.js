const db = require("../config/db");

exports.findByUsername = (username) => {
  return db.query("SELECT * FROM users WHERE username=$1", [username]);
};
