const express = require("express");

const router = express.Router();

const { query } = require("../db");

router.get("/", async (req, res) => {
  try {
    const sql = "SELECT * FROM NOTICIAS WHERE deleted_at IS NULL";

    const result = await query(sql);

    if (!result.rows.length) return res.status(200).json([]);

    return res.status(200).json(result.rows);
  } catch (error) {
    return res.status(500).json(error);
  }
});

router.get("/:news_id", async (req, res) => {
  const { news_id } = req.params;

  const sql = "SELECT * FROM NOTICIAS WHERE id = $1";
  try {
    const result = await query(sql, [news_id]);

    if (!result.rows.length) return res.status(200).json([]);

    return res.status(200).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json(error);
  }
});

router.post("/", async (req, res) => {
  try {
    const { title, category_id, content } = req.body;

    const sql =
      "INSERT INTO NOTICIAS (title, category_id, content) VALUES ($1, $2, $3)";

    const result = await query(sql, [title, category_id, content]);

    return res.status(201).json({ message: "Noticia criada com sucesso!" });
  } catch (error) {
    return res.status(500).json(error);
  }
});

router.put("/:news_id", checkUpdateParams, async (req, res) => {
  try {
    const { news_id } = req.params;
    const { title, category_id, content } = req.body;

    const sql =
      "UPDATE  NOTICIAS SET title = $1 , category_id = $2,  content = $3 WHERE id = $4 ";

    const result = await query(sql, [title, category_id, content, news_id]);

    return res.status(200).json({ message: "Noticia atualzada " });
  } catch (error) {
    return res.status(500).json(error);
  }
});

router.delete("/:news_id", async (req, res) => {
  try {
    const { news_id } = req.params;

    const sql = "UPDATE  NOTICIAS SET deleted_at = NOW() WHERE id = $1";

    const result = await query(sql, [news_id]);

    if (!result.rowCount) {
      return res.status(404).json({ error: "Notícia não encontrada" });
    }

    return res.status(200).json({ message: "Noticia deletada" });
  } catch (error) {
    return res.status(500).json(error);
  }
});

function checkUpdateParams(req, res, next) {
  const { title, category_id, content } = req.body;

  if (!title || !category_id || !content) {
    return res.status(400).json({ message: "Missing params" });
  }

  next();
}

module.exports = router;
