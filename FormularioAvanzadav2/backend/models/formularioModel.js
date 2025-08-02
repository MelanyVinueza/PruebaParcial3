const db = require('../config/db');

const guardarFormulario = ({ nombre, correo, mensaje }, callback) => {
  const sql = 'INSERT INTO formularios (nombre, correo, mensaje) VALUES (?, ?, ?)';
  db.query(sql, [nombre, correo, mensaje], (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  });
};

module.exports = {
  guardarFormulario
};
