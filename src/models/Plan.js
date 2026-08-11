import mongoose from 'mongoose';

const planSchema = new mongoose.Schema(
    {
        consulta:{
            type: String,
            required: [true, 'La consulta es obligatoria'],
            trim: true,
        },
        respuesta:{
            type: String,
            required: [true, 'La respuesta es obligatoria'],
        },
        parametros:{
            tipoActividad: String,
            presupuesto: String,
            nivelAdrenalina: String,
        },
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:'User',
            required:true,
        },
    },
    {timestamps:true}
);
// hola subete a git
export default mongoose.model('plan', planSchema);