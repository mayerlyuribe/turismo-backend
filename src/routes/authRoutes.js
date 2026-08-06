import { Router } from 'express';
import { check } from 'express-validator';
import { register, login } from '../controllers/authController.js';
import { validarCampos } from '../middlewares/validar-campos.js';

const router = Router();

router.post('/register', [
    check('nombre', 'El nombre es obligatorio').not().isEmpty().trim(),
    check('correo', 'El correo no es válido').isEmail().normalizeEmail(),
    check('password', 'La contraseña debe tener al menos 6 caracteres').isLength({ min: 6 }),
    check('password', 'La contraseña debe tener al menos una mayúscula').matches(/[A-Z]/),
    check('password', 'La contraseña debe tener al menos un número').matches(/[0-9]/),
    validarCampos,
], register);

router.post('/login', [
    check('correo', 'El correo no es válido').isEmail().normalizeEmail(),
    check('password', 'La contraseña es obligatoria').not().isEmpty(),
    validarCampos,
], login);

export default router;