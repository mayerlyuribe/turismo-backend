import mongoose from 'mongoose';
import dns from 'dns';

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        if (!mongoUri) {
            console.error('Error: MONGODB_URI no definida');
            process.exit(1);
        }
        try {
            const conn = await mongoose.connect(mongoUri);
            console.log(`MongoDB conectado: ${conn.connection.host}`);
        } catch (err) {
            const msg = err?.message || '';
            if (msg.includes('querySrv') && msg.includes('ECONNREFUSED')) {
                dns.setServers(['8.8.8.8', '8.8.4.4']);
                const conn = await mongoose.connect(mongoUri);
                console.log(`MongoDB conectado (fallback DNS): ${conn.connection.host}`);
            } else {
                throw err;
            }
        }
    } catch (error) {
        console.error(`Error al conectar: ${error.message}`);
        process.exit(1);
    }
};

export default connectDB;