import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Curtida = sequelize.define('Curtida', {}, {
  tableName: 'curtidas',
  timestamps: true,
  indexes: [
    {unique: true, fields: [
      'atividade_id', 'usuario_id'] },
  ],
});

export default Curtida;