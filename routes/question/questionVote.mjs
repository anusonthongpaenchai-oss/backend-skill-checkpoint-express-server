import { Router } from "express";
import connectionPool from "../../utils/db.mjs";
import { voteValidation } from "../../middlewares/vote.validation.mjs";

const questionVote = Router()

// Get vote of question
questionVote.get("/:questionId/vote", async (req, res) => {
    const questionIdFromClient = req.params.questionId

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

        /* ================= Vote Aggregation ================= */
        const sumVote = await connectionPool.query(
            `
            SELECT
                questions.id,
                questions.title,
                COALESCE(SUM(question_votes.vote), 0) AS total_votes
            FROM questions
            LEFT JOIN question_votes
            ON questions.id = question_votes.question_id
            WHERE questions.id = $1
            GROUP BY questions.id, questions.title;
        `,
            [questionIdFromClient]
        );

        return res.status(200).json({
            data: sumVote.rows[0]
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to fetch vote questions.",
            error: `Get Error is ${error}`,
        });
    }
})

// Post vote of question
questionVote.post("/:questionId/vote", [voteValidation], async (req, res) => {
    const questionIdFromClient = req.params.questionId
    const { vote } = req.body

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

        /* ================= Vote Creation ================= */
        await connectionPool.query(
            `
          INSERT INTO question_votes (question_id, vote)
          VALUES ($1, $2)
        `,
            [questionIdFromClient, vote]
        );

        return res.status(200).json({
            message: "Vote on the question has been recorded successfully.",
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to vote questions.",
            error: `Get Error is ${error}`,
        });
    }
})

export default questionVote