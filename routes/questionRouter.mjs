import { Router } from "express";
import question from "./question/question.mjs";
import questionSearch from "./question/questionSearch.mjs";
import questionAnswer from "./question/questionIdAnswer.mjs";
import questionVote from "./question/questionVote.mjs";

const questionRouter = Router()

/* search */
questionRouter.use("/", questionSearch);

/* answers under question */
questionRouter.use("/", questionAnswer);

/* votes under question */
questionRouter.use("/", questionVote);

/* core questions CRUD */
questionRouter.use("/", question);

export default questionRouter;