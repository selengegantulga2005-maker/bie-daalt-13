const { getDb } = require('../database');

function getAllTasks({ status, priority, label, search } = {}) {
  const db = getDb();
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }
  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }
  if (label) {
    query += ' AND label = ?';
    params.push(label);
  }
  if (search) {
    query += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  query += ' ORDER BY created_at DESC';
  return db.prepare(query).all(...params);
}

function getTaskById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM tasks WHERE id = ?').get(id);
}

function createTask({ title, description = '', status = 'todo', priority = 'medium', due_date = null, label = '' }) {
  const db = getDb();
  const stmt = db.prepare(`
    INSERT INTO tasks (title, description, status, priority, due_date, label)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  const result = stmt.run(title, description, status, priority, due_date, label);
  return getTaskById(result.lastInsertRowid);
}

function updateTask(id, fields) {
  const db = getDb();
  const allowed = ['title', 'description', 'status', 'priority', 'due_date', 'label'];
  const updates = Object.keys(fields).filter(k => allowed.includes(k));

  if (updates.length === 0) return getTaskById(id);

  const setClauses = updates.map(k => `${k} = ?`).join(', ');
  const values = updates.map(k => fields[k]);
  values.push(id);

  db.prepare(`UPDATE tasks SET ${setClauses} WHERE id = ?`).run(...values);
  return getTaskById(id);
}

function deleteTask(id) {
  const db = getDb();
  const task = getTaskById(id);
  if (!task) return null;
  db.prepare('DELETE FROM tasks WHERE id = ?').run(id);
  return task;
}

function getStats() {
  const db = getDb();
  const total = db.prepare('SELECT COUNT(*) as count FROM tasks').get().count;
  const done = db.prepare("SELECT COUNT(*) as count FROM tasks WHERE status = 'done'").get().count;
  const overdue = db.prepare(
    "SELECT COUNT(*) as count FROM tasks WHERE due_date < date('now') AND status != 'done'"
  ).get().count;
  return { total, done, inProgress: db.prepare("SELECT COUNT(*) as count FROM tasks WHERE status = 'in-progress'").get().count, overdue };
}

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask, getStats };
