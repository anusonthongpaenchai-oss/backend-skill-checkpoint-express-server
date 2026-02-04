import connectionPool from "../../utils/db.mjs";
import { Router } from "express";
import { questionValidation } from "../../middlewares/question.validation.mjs";

const question = Router()

/* ================= List Questions ================= */
question.get("/", async (req, res) => {
    try {
        const result = await connectionPool.query(`
        SELECT * FROM questions
      `);

        return res.status(200).json({
            data: result.rows,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch questions.",
            error: `Get Error is ${error}`,
        });
    }
});

/* ================= Question Detail ================= */
question.get("/:questionId", async (req, res) => {
    const questionIdFromClient = req.params.questionId;

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `
          SELECT 1
          FROM questions
          WHERE id = $1
        `,
            [questionIdFromClient]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(404).json({
                message: "Question not found.",
            });
        }

        /* ================= Data Retrieval ================= */
        const result = await connectionPool.query(
            `
          SELECT
            id,
            title,
            description,
            category
          FROM questions
          WHERE id = $1
        `,
            [questionIdFromClient]
        );

        return res.status(200).json({
            data: result.rows[0],
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch questions.",
            error: `Get Error is ${error}`,
        });
    }
});

/* ================= Create Question ================= */
question.post("/", [questionValidation], async (req, res) => {
    let { title, description, category } = req.body;

    if (!category || !category.trim()) {
        category = "Etc."
    }

    try {
        await connectionPool.query(
            `
            INSERT INTO questions (title, description, category)
            VALUES ($1, $2, $3)
          `,
            [title, description, category]
        );

        return res.status(201).json({
            message: "Question created successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to create question.",
            error: `Create Error is ${error}`
        });
    }
}
);

/* ================= Update Question ================= */
question.put("/:questionId", [questionValidation], async (req, res) => {
    const { title, description, category } = req.body;
    const questionIdFromClient = req.params.questionId;

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `
            SELECT 1
            FROM questions
            WHERE id = $1
          `,
            [questionIdFromClient]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(404).json({
                message: "Question not found.",
            });
        }

        /* ================= Data Update ================= */
        await connectionPool.query(
            `
            UPDATE questions
            SET
              title = COALESCE($2, title),
              description = COALESCE($3, description),
              category = COALESCE($4, category)
            WHERE id = $1
          `,
            [
                questionIdFromClient,
                title ?? null,
                description ?? null,
                category ?? null,
            ]
        );

        return res.status(200).json({
            message: "Question updated successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch questions.",
            error: `Get Error is ${error}`,
        });
    }
}
);

/* ================= Delete Question ================= */
question.delete("/:questionId", async (req, res) => {
    const questionIdFromClient = req.params.questionId;

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `
          SELECT 1
          FROM questions
          WHERE id = $1
        `,
            [questionIdFromClient]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(400).json({
                message: "Question not found.",
            });
        }

        /* ================= Data Deletion ================= */
        await connectionPool.query(
            `
          DELETE FROM questions
          WHERE id = $1
        `,
            [questionIdFromClient]
        );

        return res.status(200).json({
            message: "Question post has been deleted successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to delete questions.",
            error: `Get Error is ${error}`,
        });
    }
});

export default question;