export const getPerfil = async (req, res) => {
    try {
        res.json({ success: true, data: req.usuario });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updatePerfil = async (req, res) => {
    try {
        const { intereses, presupuesto } = req.body;
        const update = {};
        if (intereses) update['perfil.intereses'] = intereses;
        if (presupuesto) update['perfil.presupuesto'] = presupuesto;

        const User = (await import('../models/User.js')).default;
        const user = await User.findByIdAndUpdate(
            req.usuario._id,
            update,
            { new: true, runValidators: true }
        );
        res.json({ success: true, data: user });
    } catch (error) {
        res.status(400).json({ success: false, message: error.message });
    }
};