const express = require('express');
const path = require('path');
const helmet = require('helmet');
const morgan = require('morgan');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir Bootstrap desde node_modules
app.use('/bootstrap/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.use('/bootstrap/js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));

// Rutas
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Mi Página Web Moderna</title>
        <link href="/bootstrap/css/bootstrap.min.css" rel="stylesheet">
        <style>
            .hero {
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                color: white;
                padding: 100px 0;
                text-align: center;
            }
            .feature-icon {
                width: 60px;
                height: 60px;
                background: #007bff;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 20px;
                color: white;
                font-size: 24px;
            }
        </style>
    </head>
    <body>
        <!-- Navbar -->
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container">
                <a class="navbar-brand" href="#">MiWeb</a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNav">
                    <ul class="navbar-nav ms-auto">
                        <li class="nav-item"><a class="nav-link active" href="/">Inicio</a></li>
                        <li class="nav-item"><a class="nav-link" href="/about">Nosotros</a></li>
                        <li class="nav-item"><a class="nav-link" href="/contact">Contacto</a></li>
                    </ul>
                </div>
            </div>
        </nav>

        <!-- Hero Section -->
        <section class="hero">
            <div class="container">
                <h1 class="display-4 fw-bold">¡Bienvenido!</h1>
                <p class="lead">Tu servidor Express está funcionando correctamente</p>
                <a href="#features" class="btn btn-light btn-lg">Ver Características</a>
            </div>
        </section>

        <!-- Features Section -->
        <section id="features" class="py-5">
            <div class="container">
                <div class="row text-center">
                    <div class="col-md-4">
                        <div class="feature-icon">🚀</div>
                        <h3>Rápido</h3>
                        <p>Optimizado para máximo rendimiento</p>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-icon">📱</div>
                        <h3>Responsive</h3>
                        <p>Se adapta a todos los dispositivos</p>
                    </div>
                    <div class="col-md-4">
                        <div class="feature-icon">⚡</div>
                        <h3>Moderno</h3>
                        <p>Tecnologías actualizadas</p>
                    </div>
                </div>
            </div>
        </section>

        <script src="/bootstrap/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
    `);
});

app.get('/about', (req, res) => {
    res.send('<h1>Página Nosotros</h1><p>Esta es la página about</p>');
});

app.get('/contact', (req, res) => {
    res.send('<h1>Contacto</h1><p>Esta es la página de contacto</p>');
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en: http://localhost:${PORT}`);
    console.log(`📁 Entorno: ${process.env.NODE_ENV || 'development'}`);
});