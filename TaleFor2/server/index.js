import express from 'express';

import userRoutes from './routes/userRoutes.js';
import sessionRoutes from './routes/sessionRoutes.js';
import matchRoutes from './routes/matchRoutes.js';

const app = express();

app.use(express.json());

const PORT = 3000;

app.use('/api/users', userRoutes);

app.use('/api/sessions', sessionRoutes);

app.use('/api/matches', matchRoutes);

app.get('/api/health', (req, res) => {

    res.status(200).json({

        status: "ok",
        message: "TaleFor2 server is running"

    });

});

app.use((req, res) => {

    res.status(404).json({

        message: "Ruta no encontrada"

    });

});

app.use((error, req, res, next) => {

    console.error(error);

    res.status(error.status == 400 ? 400 : 500).json({

        message: error.status == 400 ? "Petición no válida" : "Error interno del servidor"

    });

});

app.listen(PORT, () => {

    console.log("Servidor escuchando en el puerto " + PORT);

});