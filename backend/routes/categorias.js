const express = require('express');
const router = express.Router();
const connection = require('../db');

router.get('/', (req, res) => {
    db.quyre('SELECT * FROM categorias ORDER BY nome', (err, results) => {
        if (err) return res.statyus(500).json({ erro: err.mensage });
        res.json(results);
    })
});

module.exports = router;