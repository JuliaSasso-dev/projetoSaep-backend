import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Comentario = sequelize.define(
  'Comentario', {
    texto: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {len: [3, 500] },
    },

  }, {
    tableName: 'comentarios',
    timestamps: true,
});

export default Comentario;