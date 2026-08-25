import db from '../models/index.js';

const { User, Activity } = db;

export const me = async (req, res) => {
  const user = await User.findByPk(req.userId, {
    attributes: ['id', 'name', 'profileImage'],
  });

  if (!user) return res.status(404).json({ message: 'Usuário não encontrado' });

  const activities = await Activity.findAll({ where: { userId: req.userId } });

  const activitiesCount = activities.length;
  const caloriesCount = activities.reduce((sum, a) => sum + Number(a.calories), 0);

  res.json({
    id: user.id,
    name: user.name,
    profileImage: user.profileImage,
    activitiesCount,
    caloriesCount,
  });
};