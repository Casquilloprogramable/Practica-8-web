
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()

app.use(express.json())

// Rutas de la API
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

// Conectar MongoDB e iniciar servidor
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conectado a MongoDB')

        app.listen(process.env.PORT || 3000, () => {
            console.log('Servidor corriendo en http://localhost:3000')
        })
    })
    .catch(error => {
        console.log('Error al conectar con MongoDB:', error.message)
    })
