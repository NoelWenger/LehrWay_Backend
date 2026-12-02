import express from 'express'
import pool from './db.js'

const router = express.Router()


router.get('/benutzer', async (req, res) => {
    try {
        const users = await pool.query(`
            SELECT
                id,
                username,
                email,
                rolle,
                zuletzt_aktiv
            FROM user
            ORDER BY username
        `)

        res.json({
            users: users.map(user => ({
                id: Number(user.id),
                username: user.username,
                email: user.email,
                rolle: user.rolle,
                zuletzt_aktiv: user.zuletzt_aktiv,
            })),
        })
    } catch (error) {
        console.error('Benutzer laden:', error)

        res.status(500).json({
            message: 'Benutzer konnten nicht geladen werden.',
        })
    }
})

router.put('/benutzer/:id/rolle', async (req, res) => {
    const userId = Number(req.params.id)
    const { rolle } = req.body || {}

    const erlaubteRollen = [
        'unbestaetigt',
        'user',
        'admin',
    ]

    if (
        !Number.isInteger(userId) ||
        !erlaubteRollen.includes(rolle)
    ) {
        return res.status(400).json({
            message: 'Ungültige Benutzer-ID oder Rolle.',
        })
    }

    if (userId === req.user.id) {
        return res.status(400).json({
            message: 'Du kannst deine eigene Rolle nicht ändern.',
        })
    }

    try {
        const result = await pool.query(
            'UPDATE user SET rolle = ? WHERE id = ?',
            [rolle, userId],
        )

        res.json({
            success: true,
        })
    } catch (error) {
        console.error('Benutzerrolle ändern:', error)

        res.status(500).json({
            message: 'Die Rolle konnte nicht geändert werden.',
        })
    }
})

export default router