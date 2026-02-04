import { Router } from "express";
import connectionPool from "../utils/db.mjs";
import { voteValidation } from "../middlewares/vote.validation.mjs";

const answerVote = Router();

// Get vote of answers
answerVote.get("/:answerId/vote", async (req, res) => {
    const answerIdFromClient = req.params.answerId;

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `
          SELECT 1
          FROM answers
          WHERE id = $1
        `,
            [answerIdFromClient]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(404).json({
                message: "Answer not found.",
            });
        }
        
        /* ================= Vote Aggregation ================= */
        const sumVote = await connectionPool.query(
            `
            SELECT
                answers.id,
                answers.content,
                COALESCE(SUM(answer_votes.vote), 0) AS total_votes
            FROM answers
            LEFT JOIN answer_votes
            ON answers.id = answer_votes.answer_id
            WHERE answers.id = $1
            GROUP BY answers.id, answers.content;
        `,
            [answerIdFromClient]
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

// Post vote of answers
answerVote.post("/:answerId/vote", [voteValidation], async (req, res) => {
    const answerIdFromClient = req.params.answerId;
    const { vote } = req.body

    try {
        /* ================= Existence Check ================= */
        const checkQuestion = await connectionPool.query(
            `
          SELECT 1
          FROM answers
          WHERE id = $1
        `,
            [answerIdFromClient]
        );

        if (checkQuestion.rowCount === 0) {
            return res.status(404).json({
                message: "Answer not found.",
            });
        }

        /* ================= Vote Creation ================= */
        await connectionPool.query(
            `
          INSERT INTO answer_votes (answer_id, vote)
          VALUES ($1, $2)
        `,
            [answerIdFromClient, vote]
        );

        return res.status(200).json({
            message: "Vote on the answer has been recorded successfully."
        });
    } catch (error) {
        return res.status(500).json({
            message: "Unable to vote answer.",
            error: `Get Error is ${error}`,
        });
    }
})

export default answerVote;