const express = require('express');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');

const app = express();
const PORT = process.env.PORT || 3000;

// Configurar motor de plantillas EJS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('layout', 'layouts/main');

// Usar express-ejs-layouts
app.use(expressLayouts);

// Servir archivos estáticos (CSS, imágenes, JS del cliente)
app.use(express.static(path.join(__dirname, 'public')));

// Rutas
const webRoutes = require('./routes/web');
app.use('/', webRoutes);

// 404
app.use((req, res) => {
    res.status(404).sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Servidor
app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});