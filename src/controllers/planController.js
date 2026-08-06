import Plan from '../models/Plan.js';
import { generarRecomendacion } from '../services/geminiService.js';

export const crearPlan = async (req, res) => {
    try {
        const { consulta, tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina } = req.body;

        const respuesta = await generarRecomendacion({
            consulta,
            tipoActividad,
            presupuesto,
            tiempoDisponible,
            nivelAdrenalina,
            perfilUsuario: req.usuario.perfil,
        });

        const plan = await Plan.create({
            consulta,
            respuesta,
            parametros: { tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina },
            user: req.usuario._id,
        });

        res.status(201).json({ success: true, data: plan });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getPlanes = async (req, res) => {
    try {
        const planes = await Plan.find({ user: req.usuario._id }).sort({ createdAt: -1 });
        res.json({ success: true, count: planes.length, data: planes });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const deletePlan = async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);
        if (!plan) {
            return res.status(404).json({ success: false, message: 'Plan no encontrado' });
        }
        if (plan.user.toString() !== req.usuario._id.toString()) {
            return res.status(403).json({ success: false, message: 'No tienes permiso para eliminar este plan' });
        }
        await Plan.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Plan eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};