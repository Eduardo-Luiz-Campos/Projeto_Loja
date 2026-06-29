const express = require('express');
const router = express.Router();

const db = require('../db');

router.get('/', (req, res) => {
    const sql = `SELECT p.*, c.nome AS categoria
    FROM produtos p 
    LEFT JOIN categorias c ON p.categoria_id = c.id
    ORDER BY p.id`;

    db.query(sql, (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.json(results);
    });
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const sql =
    `SELECT p.*, c.nome AS categoria
    FROM produtos p
    LEFT JOIN categorias c ON p.categoria_id = c.id
    WHERE p.id = ?`;
    
    db.query(sql, [id], (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (results.length === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json(results[0]);
    });
});

router.post('/', (req, res) => {
    const { nome, descricao, preco, estoque, categoria_id } = req.body;
    if (!nome || !preco) return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });

    const sql = 'INSERT INTO produtos (nome, descricao, preco, estoque, categoria_id) VALUES (?, ?, ?, ?, ?)';
    const valores = [nome, descricao, preco, estoque, categoria_id];
    db.query(sql, valores, (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        res.status(201).json({ id: results.insertId });
    });
});

router.put('/:id', (req, res) => {
    const { id } = req.params;
    const { nome, descricao, preco, estoque, categoria_id } = req.body;

    const sql = 'UPDATE produtos SET nome = ?, descricao = ?, preco = ?, estoque = ?, categoria_id = ? WHERE id = ?';
    const valores = [nome, descricao, preco, estoque, categoria_id, id];

    db.query(sql, valores, (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json({ mensagem: 'Produto atualizado com sucesso' });
    });
});

router.delete('/:id', (req, res) => {
    const { id } = req.params;
    db.query('DELETE FROM produtos WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ erro: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ erro: 'Produto não encontrado' });
        res.json({ mensagem: 'Produto deletado com sucesso' });
    });
});

module.exports = router;