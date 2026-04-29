const VALID_STATUSES = ['todo', 'in-progress', 'done'];
const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateCreateTask(req, res, next) {
  const { title, status, priority, due_date } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'title заавал байна (хоосон биш)' });
  }
  if (title.trim().length > 255) {
    return res.status(400).json({ error: 'title 255 тэмдэгтээс урт байж болохгүй' });
  }
  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: `status нь ${VALID_STATUSES.join(', ')} байх ёстой` });
  }
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `priority нь ${VALID_PRIORITIES.join(', ')} байх ёстой` });
  }
  if (due_date && isNaN(Date.parse(due_date))) {
    return res.status(400).json({ error: 'due_date нь хүчинтэй огноо байх ёстой (ISO 8601)' });
  }

  req.body.title = title.trim();
  next();
}

function validateUpdateTask(req, res, next) {
  const { title, status, priority, due_date } = req.body;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      return res.status(400).json({ error: 'title хоосон байж болохгүй' });
    }
    if (title.trim().length > 255) {
      return res.status(400).json({ error: 'title 255 тэмдэгтээс урт байж болохгүй' });
    }
    req.body.title = title.trim();
  }
  if (status && !VALID_STATUSES.includes(status)) {
    return res.status(400).json({ error: `status нь ${VALID_STATUSES.join(', ')} байх ёстой` });
  }
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({ error: `priority нь ${VALID_PRIORITIES.join(', ')} байх ёстой` });
  }
  if (due_date !== undefined && due_date !== null && due_date !== '' && isNaN(Date.parse(due_date))) {
    return res.status(400).json({ error: 'due_date нь хүчинтэй огноо байх ёстой (ISO 8601)' });
  }

  next();
}

module.exports = { validateCreateTask, validateUpdateTask };
