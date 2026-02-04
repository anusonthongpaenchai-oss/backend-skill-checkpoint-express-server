export function voteValidation(req, res, next) {
    const { vote } = req.body
    const isVote = [1, -1]

    if (!isVote.includes(Number(vote))) {
        return res.status(400).json({
            message: "Invalid vote value."
        })
    }

    next()
}