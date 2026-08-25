export default (sequelize, DataTypes) => {
  const Like = sequelize.define('Like', {
    userId: { type: DataTypes.INTEGER, allowNull: false },
    activityId: { type: DataTypes.INTEGER, allowNull: false },
  }, {
    tableName: 'curtidas',
    timestamps: true,
    indexes: [
      { unique: true, fields: ['userId', 'activityId'] },
    ],
  });

  Like.associate = (models) => {
    Like.belongsTo(models.User, { foreignKey: 'userId' });
    Like.belongsTo(models.Activity, { foreignKey: 'activityId' });
  };

  return Like;
};