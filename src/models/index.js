import sequelize from '../config/database.js';

import Usuario from './usuario.model.js';
import Atividade from './atividade.model.js';
import Curtida from './curtida.model.js';
import Comentario from './comentario.model.js';

const db = {};
db.Usuario = Usuario;
db.Atividade = Atividade;
db.Curtida = Curtida;
db.Comentario = Comentario;

Object.values(db).forEach((model) => {
  if (model.associate) model.associate(db);
});

db.sequelize = sequelize;

export default db;