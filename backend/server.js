const express = require('express');
const app = express();

const modoRoutes = require('./router/modosRoute');
const cors = require('cors');

app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'DELETE'],
    allowedHeaders: ['Content-Type']
}));

app.use(express.json());

app.use('/api', modoRoutes);

app.listen(3000, () => {
    console.log('Servidor corriendo en el puerto 3000');
});