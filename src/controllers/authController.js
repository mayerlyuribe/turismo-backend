import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generarJWT } from "../middlewares/validar-jwt.js";

export const register = async (req, res) => {
    try {
        const { nombre, correo, password } = req.body;
        const user = await User.create({ nombre, correo, password });
        const token = await generarJWT(user._id);
        const userResponse = user.toObject();
        delete userResponse.password;
        res.status(201).json({ success: true, token, data: userResponse });
    } catch (error) {
        if (error.code === 11000) {
            return res
                .status(400)
                .json({ success: false, message: "El correo ya está registrado" });
        }
        res.status(400).json({ success: false, message: error.message });
    }
};

export const login = async (req, res) => {
    try {
        const { correo, password } = req.body;
        const user = await User.findOne({ correo }).select("+password");
        if (!user) {
            return res
                .status(401)
                .json({ success: false, message: "Credenciales incorrectas" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res
                .status(401)
                .json({ success: false, message: "Credenciales incorrectas" });
        }
        const token = await generarJWT(user._id);
        const userResponse = user.toObject();
        delete userResponse.password;
        res.json({ success: true, token, data: userResponse });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
