const express = require("express");
const path = require("path");
require("dotenv").config();
const mongooose = require("mongoose");

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

mongooose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUniFiedTopology: true,
  })

  .then(() => console.log("Conectado ao Banco de Dados"))
  .catch((err) => console.error("Erro na Conexão com o Banco de Dados", err));

const authRoutes = require('./')

const PORT = process.env.PORT || 6000;
app.listen(PORT, () =>
  console.log(`Servidor Rodando na Porta http://localhost:${PORT}`)
);
