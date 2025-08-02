const formularioModel = require('../models/formularioModel');

const guardarFormulario = (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !correo || !mensaje) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  formularioModel.guardarFormulario({ nombre, correo, mensaje }, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Error guardando en la base de datos' });
    }
    res.json({ message: 'Formulario guardado con éxito', id: results.insertId });
  });
};

module.exports = {
  guardarFormulario
};
