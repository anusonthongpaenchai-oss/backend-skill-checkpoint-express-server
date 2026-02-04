export async function questionValidation(req, res, next) {
    const { title, description, category } = req.body;

    if (!title || !title.trim() || !description || !description.trim()) {
        return res.status(400).json({
            message: "Invalid request data."
        })
    }

    next()
}