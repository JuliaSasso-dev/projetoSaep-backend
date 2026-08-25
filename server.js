import 'dotenv/config';
import express from 'express';
import sequelize from './src/config/database.js';
import './src/models/usuario.model.js';

import cors from 'cors';
import db from './src/models/index.js';
import authRoutes from './src/routes/auth.routes.js';
import atividadeRoutes from './src/routes/atividade.routes.js';
import curtidaRoutes from './src/routes/curtida.routes.js';
import comentarioRoutes from './src/routes/comentario.routes.js';

const app = express ();
app.use(cors());
app.use(express.json());

app.use('/auth', authRoutes);
app.use('/activities', atividadeRoutes);
app.use('/likes', curtidaRoutes);
app.use('/comments', comentarioRoutes);
app.use('/users', usuarioRoutes);

sequelize.sync({alter: true}).then(() => {
    app.listen(process.env.PORT, () =>
    console.log(`Servidor rodando na porta ${process.env.PORT}`));
});