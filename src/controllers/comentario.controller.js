import db from '../models/index.js';

const { Comment } = db;

export const create = async (req, res) => {
  const { activityId } = req.params;
  const { text } = req.body;

  if (!text || text.trim().length === 0) {
    return res.status(400).json({ message: 'não é possível enviar um comentário vazio' });
  }
  if (text.trim().length <= 2) {
    return res.status(400).json({ message: 'comentário muito curto' });
  }

  const comment = await Comment.create({ text, userId: req.userId, activityId });
  res.status(201).json(comment);
};