import sequelize from "../config/database.js";
import Usuario from "./usuario.model.js";
import Atividade from "./atividade.model.js";
import Curtida from "./curtida.model.js";
import Comentario from "./comentario.model.js";


Usuario.hasMany(Atividade, {foreignKey: 'usuario_id'});
Atividade.belongsTo(Usuario, {foreignKey: 'usuario_id'});

Atividade.hasMany(Curtida, {foreignKey: 'atividade_id', onDelete: 'CASCADE'});
Curtida.belongsTo(Atividade, {foreignKey: 'atividade_id'});

Atividade.hasMany(Comentario, {foreignKey: 'atividade_id', onDelete: 'CASCADE'});
Comentario.belongsTo(Atividade, {foreignKey: 'atividade_id'});

Usuario.hasMany(Curtida, {foreignKey: 'usuario_id'});
Curtida.belongsTo(Usuario, {foreignKey: 'usuario_id'});

Usuario.hasMany(Comentario, {foreignKey: 'usuario_id'});
Comentario.belongsTo(Usuario, { foreignKey: 'usuario_id'});

export {sequelize, Usuario, Atividade, Comentario, Curtida };