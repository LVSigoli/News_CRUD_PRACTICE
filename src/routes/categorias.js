const express = require("express");

const router = express.Router();

const { query } = require("../db");

router.get("/", async (req, res) => {
  const sql = "SELECT * FROM CATEGORIAS";

  const result = await query(sql);

  return res.status(200).json(result.rows);
});

router.get("/:category_id", async (req, res) => {
  const { category_id } = req.params;

  const sql = `SELECT * FROM CATEGORIAS WHERE id = $1`;

  const result = await query(sql, [category_id]);

  return res.status(200).json(result.rows[0]);
});

router.post("/", async (req, res) => {
  const { title } = req.body;

  const sql = "INSERT INTO CATEGORIAS (title) VALUES ($1)";

  if (!title) {
    return res.status(400).json({ error: "O campo titulo obrigatório" });
  }

  const result = await query(sql, [title]);

  res.status(201).json({ message: "Categoria criada" });
});

router.put("/:category_id", async (req, res) => {
  const { title } = req.body;
  const { category_id } = req.params;

  const sql = "UPDATE categorias SET title = $1 WHERE id = $2";

  if (!title) return res.status(400).json({ error: "title é obrigatório" });

  const result = await query(sql, [title, category_id]);

  res.status(201).json({ message: "atualizado" });
});

router.delete("/:category_id", async (req, res) => {
  const { category_id } = req.params;

  const sql = "UPDATE CATEGORIAS SET deleted_at = NOW() WHERE ID = $1 ";

  const result = await query(sql, [category_id]);

  return res.status(200).json({ message: "Categoria removida com sucesso" });
});

module.exports = router;
