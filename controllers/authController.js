
const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Registrar usuario
const registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        if (!nombre || !email || !password) {
            return res.status(400).json({
                mensaje: 'Todos los campos son obligatorios'
            })
        }

        const usuarioExiste = await Usuario.findOne({ email })

        if (usuarioExiste) {
            return res.status(409).json({
                mensaje: 'El correo ya está registrado'
            })
        }

        const passwordEncriptada = await bcrypt.hash(password, 10)

        const usuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al registrar usuario'
        })
    }
}

// Iniciar sesión
const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                mensaje: 'Email y contraseña son obligatorios'
            })
        }

        const usuario = await Usuario.findOne({ email })

        if (!usuario || !(await bcrypt.compare(password, usuario.password))) {
            return res.status(401).json({
                mensaje: 'Credenciales invalidas'
            })
        }

        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })

    } catch (error) {
        res.status(500).json({
            mensaje: 'Error al iniciar sesión'
        })
    }
}

module.exports = { registrar, login }
