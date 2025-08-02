const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const formularioRoutes = require('./routes/formularioRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/api', formularioRoutes);

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor backend escuchando en http://localhost:${PORT}`);
});
