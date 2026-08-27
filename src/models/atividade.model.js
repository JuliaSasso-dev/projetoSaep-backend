import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Atividade = sequelize.define(
  'Atividade', {
    tipo: {
      type: DataTypes.ENUM('corrida', 'caminhada', 'trilha'),
      allowNull: false,
  },

    distancia_percorrida: {
    type: DataTypes.INTEGER,
    allowNull: false, 
  },

  duracao_atividade: {
    type: DataTypes.INTEGER,
  allowNull: false,
  },

  quantidade_calorias: {
    type: DataTypes.INTEGER,
    allowNull: false }, 
    
  }, {
    tableName: 'atividades',
    timestamps: true,
  });

  export default Atividade;