import db from '../models/index.js';

const { Like } = db;

export const toggle = async (req, res) => {
  const { activityId } = req.params;
  const userId = req.userId;

  const existing = await Like.findOne({ where: { userId, activityId } });

  if (existing) {
    await existing.destroy();
  } else {
    await Like.create({ userId, activityId });
  }

  const count = await Like.count({ where: { activityId } });
  res.json({ liked: !existing, likesCount: count });
};