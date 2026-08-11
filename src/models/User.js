import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
    {
        nombre: {
            type: String,
            required: [true, "el nombre es obligatorio"],
            trim: true,
        },
        correo: {
            type: String,
            required: [true, "el correo es obligatorio"],
            trim: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: [true, "la contraseña es obligatoria"],
            select: false,
        },
        perfil: {
            intereses: {
                type: [String],
                enum: ["aventura", "naturaleza", "gastronomia", "cultura"],
                default: [],
            },
            presupuesto: {
                type: String,
                enum: ["bajo", "medio", "alto"],
                default: "medio",
            },
        },
    },
    {
        timestamps: true,
    },
);

userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;
    const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
    this.password = await bcrypt.hash(this.password, saltRounds);
});
// hola otra vez
export default mongoose.model("User", userSchema);
