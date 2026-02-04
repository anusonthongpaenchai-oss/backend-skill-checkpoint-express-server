import connectionPool from "../../utils/db.mjs";
import { Router } from "express";

const questionSearch = Router();

questionSearch.get("/search", async (req, res) => {
  const { title, category } = req.query;

  /* ================= Input Validation ================= */
  if (!title && !category) {
    return res.status(400).json({
      message: "Invalid search parameters.",
    });
  }

  let query = `SELECT * FROM questions WHERE `;
  let values = [];
  let conditions = [];

  /* ================= Query Conditions ================= */
  if (title) {
    values.push(`%${title}%`);
    conditions.push(`title ILIKE $${values.length}`);
  }

  if (category && category.toLowerCase() === "null") {
    conditions.push(`category IS NULL`);
  } else if (category) {
    values.push(`%${category}%`);
    conditions.push(`category ILIKE $${values.length}`);
  }

  query += conditions.join(" AND ");

  try {
    /* ================= Data Retrieval ================= */
    const result = await connectionPool.query(query, values);

    return res.status(200).json({
      data: result.rows,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to delete questions.",
      error: `Get Error is ${error}`,
    });
  }
});

export default questionSearch;
