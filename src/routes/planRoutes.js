import { Router } from 'express';
import { check } from 'express-validator';
import { crearPlan, getPlanes, deletePlan } from '../controllers/planController.js';
import { validarJWT } from '../middlewares/validar-jwt.js';
import { validarCampos } from '../middlewares/validar-campos.js';

const router = Router();

router.get('/', validarJWT, getPlanes);

router.post('/',
    validarJWT,
    check('consulta', 'La consulta es obligatoria').not().isEmpty().trim(),
    validarCampos,
    crearPlan
);

router.delete('/:id', validarJWT, deletePlan);

export default router;