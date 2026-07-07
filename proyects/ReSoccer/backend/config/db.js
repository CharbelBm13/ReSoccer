import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "resoccer"
});

db.connect((err) => {
  if (err) {
    console.log("Error conectando a la BD", err);
  } else {
    console.log("Conectado a MySQL 🚀");
  }
});

export default db;