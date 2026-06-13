const express = require('express');
const sequelize = require('../db'); 
const router = express.Router();

router.get('/search', async (req, res) => {
    const query = req.query.q;

    try {
        const [products] = await sequelize.query(
            `SELECT * FROM products WHERE name ILIKE :search`,
            {
                replacements: { search: `%${query}%` },
                type: sequelize.QueryTypes.SELECT
            }
        );

        res.json(products);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: 'Ошибка при поиске товаров' });
    }
});

module.exports = router;
