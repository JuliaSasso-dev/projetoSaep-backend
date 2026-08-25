export default (sequelize, DataTypes) => {
  const Comment = sequelize.define('Comment', {
    text: { type: DataTypes.STRING, allowNull: false },
  }, {
    tableName: 'comentarios',
    timestamps: true,
  });

  Comment.associate = (models) => {
    Comment.belongsTo(models.User, { foreignKey: 'userId' });
    Comment.belongsTo(models.Activity, { foreignKey: 'activityId' });
  };

  return Comment;
};