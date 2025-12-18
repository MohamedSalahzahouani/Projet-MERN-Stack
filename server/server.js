// server/server.js

import express, { json } from 'express';
import cors from 'cors';
import { connect } from 'mongoose';
import eventRoute from './routes/eventRoute.js';
import authRoute from './routes/authRoute.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(json());
app.use('/uploads', express.static('uploads'));

// Connexion à MongoDB (sans les options obsolètes !)
connect('mongodb://127.0.0.1:27017/eventmanager_db')
    .then(() => console.log('Connecté à MongoDB avec succès'))
    .catch((error) => {
        console.error('Échec de la connexion à MongoDB');
        console.error(error);
        process.exit(1); // Arrête le serveur si pas de DB
    });

// Route de bienvenue (pratique pour tester)
app.get('/', (req, res) => {
    res.json({
        message: 'API Event Manager de Ghassen – Tout est prêt !',
        endpoints: {
            tous_les_événements: 'GET /events',
            un_événement: 'GET /events/:id',
            créer: 'POST /events',
            modifier: 'PUT /events/:id',
            supprimer: 'DELETE /events/:id',
        },
    });
});

// Routes principales
app.use('/events', eventRoute);
app.use('/auth', authRoute);

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré → http://localhost:${PORT}`);
    console.log(`Test rapide → http://localhost:${PORT}/events`);
});
