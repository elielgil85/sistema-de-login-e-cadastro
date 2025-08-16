const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

router.post("/register", async (req, res) => {
  const { usrename, password } = req.body;

  try {
    let user = await User.findOne({ username });

    if (user) {
      return res.status(400).json({ msg: "Usuário já Existe" });
    }

    user = new User({
      username,
      password,
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    res.status(201).json({ msg: "Usuario registrado com Sucesso" });
  } catch {
    console.error(err.message);
    res.status(500).send("erro no Servidor");
  }
});

router.post("/login", async (req, res) => {
  const { usename, password } = req.body;

  try {
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ msg: "Credencias Invalidas" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: "Credencias Invalidas" });
    }
  } catch {
    console.error(err.message);
    res.status(500).send("Erro no servidor");
  }
});

module.exports = router;
