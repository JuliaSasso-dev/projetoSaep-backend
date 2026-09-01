import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import sequelize from './src/config/database.js';
import authRoutes from './src/routes/auth.routes.js';
import atividadeRoutes from './src/routes/atividade.routes.js';
import curtidaRoutes from './src/routes/curtida.routes.js';
import comentarioRoutes from './src/routes/comentario.routes.js';
import empresaRoutes from './src/routes/empresa.routes.js';
import usuarioRoutes from './src/routes/usuario.routes.js';
import { autenticar } from './src/middlewares/auth.middleware.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));

app.use(autenticar);
app.use('/auth', authRoutes);
app.use('/activities', atividadeRoutes);
app.use('/likes', curtidaRoutes);
app.use('/comments', comentarioRoutes);
app.use('/', empresaRoutes);
app.use('/', usuarioRoutes);

sequelize.sync({ alter: true }).then(() => {
  app.listen(process.env.PORT, () =>
    console.log(`Servidor rodando na porta ${process.env.PORT}`));
});