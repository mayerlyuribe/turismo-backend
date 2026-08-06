import { Router } from 'express';
import { check } from 'express-validator';
import { getPerfil, updatePerfil } from '../controllers/userController.js';
import { validarJWT } from '../middlewares/validar-jwt.js';
import { validarCampos } from '../middlewares/validar-campos.js';

const router = Router();

router.get('/perfil', validarJWT, getPerfil);

router.patch('/perfil',
    validarJWT,
    check('intereses', 'Intereses inválidos').optional().isArray(),
    check('intereses.*', 'Interés no válido').optional().isIn(['aventura', 'naturaleza', 'gastronomia', 'cultura']),
    check('presupuesto', 'Presupuesto debe ser bajo, medio o alto').optional().isIn(['bajo', 'medio', 'alto']),
    validarCampos,
    updatePerfil
);

export default router;