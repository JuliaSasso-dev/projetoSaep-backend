import db from '../models/index.js';

const { Activity, User, Like, Comment } = db;

export const list = async (req, res) => {
  const { type, page = 1 } = req.query;
  const limit = 4;
  const offset = (page - 1) * limit;

  const where = type ? { type } : {};

  const { rows, count } = await Activity.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
    include: [
      { model: User, attributes: ['id', 'name', 'profileImage'] },
      { model: Like },
      { model: Comment },
    ],
  });

  const data = rows.map((a) => ({
    id: a.id,
    type: a.type,
    distanceKm: (a.distance / 1000).toFixed(1),
    durationHours: (a.duration / 60).toFixed(2),
    calories: a.calories,
    user: a.User,
    likesCount: a.Likes.length,
    commentsCount: a.Comments.length,
    createdAt: a.createdAt,
  }));

  res.json({ data, total: count, totalPages: Math.ceil(count / limit) });
};

export const create = async (req, res) => {
  const { type, distance, duration, calories } = req.body;
  const missing = [];
  if (!type) missing.push('type');
  if (!distance) missing.push('distance');
  if (!duration) missing.push('duration');
  if (!calories) missing.push('calories');

  if (missing.length) {
    return res.status(400).json({ missing, message: 'Campo obrigatório' });
  }

  const activity = await Activity.create({
    type, distance, duration, calories, userId: req.userId,
  });

  res.status(201).json(activity);
};