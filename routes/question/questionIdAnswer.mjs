import { Router } from "express";
import connectionPool from "../../utils/db.mjs";
import { answerQuestionValidation } from "../../middlewares/answer.question.validation.mjs";

const questionAnswer = Router();

/* ================= List Answers ================= */
questionAnswer.get("/:questionId/answers", async (req, res) => {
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

        /* ================= Answers Retrieval ================= */
        const answers = await connectionPool.query(
            `
        SELECT
          id,
          content
        FROM answers
        WHERE question_id = $1
      `,
            [questionIdFromClient]
        );

        return res.status(200).json({
            data: answers.rows,
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to delete questions.",
            error: `Get Error is ${error}`,
        });
    }
});

/* ================= Create Answer ================= */
questionAnswer.post("/:questionId/answers", [answerQuestionValidation], async (req, res) => {
    const questionId = req.params.questionId;
    const { content } = req.body;

    if (!content || !content.trim()) {
        return res.status(400).json({
            message: "Answer content is required.",
        });
    }

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `SELECT 1 FROM questions WHERE id = $1`,
            [questionId]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(404).json({
                message: "Question not found.",
            });
        }

        /* ================= Answers Creation ================= */
        await connectionPool.query(
            `
        INSERT INTO answers (question_id, content)
        VALUES ($1, $2)
        `,
            [questionId, content]
        );

        return res.status(201).json({
            message: "Answer created successfully.",
        });

    } catch (error) {
        return res.status(500).json({
            message: "Unable to create answer.",
        });
    }
});

/* ================= Delete Answers ================= */
questionAnswer.delete("/:questionId/answers", async (req, res) => {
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

        /* ================= Ansers Deletion ================= */
        const answers = await connectionPool.query(
            `
          DELETE FROM answers
          WHERE question_id = $1
        `,
            [questionIdFromClient]
        );

        return res.status(200).json({
            message: "All answers for the question have been deleted successfully."
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to delete questions.",
            error: `Get Error is ${error}`,
        });
    }
});


export default questionAnswer;