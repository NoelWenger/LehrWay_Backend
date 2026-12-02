export function nurAdmin(req, res, next) {
    if (req.user?.rolle !== 'admin') {
        return res.status(403).json({
            message: 'Nur Administratoren dürfen diese Aktion ausführen.',
        })
    }

    next()
}