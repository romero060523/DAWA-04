const router = require('express').Router();

// Ruta principal
router.get('/', (req, res) => {
    res.render('pages/home', {
        title: 'Inicio',
        page: 'home'
    });
});

// Ruta Nosotros
router.get('/nosotros', (req, res) => {
    res.render('pages/nosotros', {
        title: 'Nosotros',
        page: 'nosotros'
    });
});

// Ruta Contáctenos
router.get('/contactenos', (req, res) => {
    res.render('pages/contactanos', {
        title: 'Contáctenos',
        page: 'contactenos',
        email: 'tecsup@edu.pe.com',
        telefono: '+51 999 888 777'
    });
});

module.exports = router;