function validateProfile(req, res, next) {
    const { name, email, title, bio } = req.body || {};

    if (!name || !email || !title || !bio) {
        return res.status(400).json({
            error: "All fields are required"
        });
    }

    next();
}

module.exports = validateProfile;