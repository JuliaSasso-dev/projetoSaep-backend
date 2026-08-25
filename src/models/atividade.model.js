export default (sequelize, DataTypes) => {
  const Activity = sequelize.define('Activity', {
    type: {
      type: DataTypes.ENUM('corrida', 'caminhada', 'trilha'),
      allowNull: false,
    },
    distance: { type: DataTypes.FLOAT, allowNull: false }, // metros
    duration: { type: DataTypes.INTEGER, allowNull: false }, // minutos
    calories: { type: DataTypes.FLOAT, allowNull: false },
  }, {
    tableName: 'atividades',
    timestamps: true,
  });

  Activity.associate = (models) => {
    Activity.belongsTo(models.User, { foreignKey: 'userId' });
    Activity.hasMany(models.Like, { foreignKey: 'activityId' });
    Activity.hasMany(models.Comment, { foreignKey: 'activityId' });
  };

  return Activity;
};