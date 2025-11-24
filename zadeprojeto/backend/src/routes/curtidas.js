const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/curtidaController");
const auth = require("../middleware/auth"); // ver nota abaixo sobre middleware

// GET /curtidas/me
router.get("/me", auth, ctrl.listarCurtidasDoUsuario);

// POST /curtidas  { produtoId }
router.post("/", auth, ctrl.criarCurtida);

// DELETE /curtidas/:produtoId
router.delete("/:produtoId", auth, ctrl.removerCurtida);

module.exports = router;
