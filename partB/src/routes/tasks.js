const express = require('express');
const router = express.Router();
const model = require('../models/taskModel');
const { validateCreateTask, validateUpdateTask } = require('../middleware/validate');

/**
 * @swagger
 * tags:
 *   name: Tasks
 *   description: Даалгавар удирдах API
 */

/**
 * @swagger
 * /api/tasks:
 *   get:
 *     summary: Бүх даалгавар авах (filter боломжтой)
 *     tags: [Tasks]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [todo, in-progress, done]
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [low, medium, high]
 *       - in: query
 *         name: label
 *         schema:
 *           type: string
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task-уудын жагсаалт
 */
router.get('/', (req, res, next) => {
  try {
    const { status, priority, label, search } = req.query;
    const tasks = model.getAllTasks({ status, priority, label, search });
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /api/tasks/stats:
 *   get:
 *     summary: Dashboard статистик
 *     tags: [Tasks]
 */
router.get('/stats', (req, res, next) => {
  try {
    const stats = model.getStats();
    res.json(stats);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /api/tasks/{id}:
 *   get:
 *     summary: Нэг даалгавар авах
 *     tags: [Tasks]
 */
router.get('/:id', (req, res, next) => {
  try {
    const task = model.getTaskById(Number(req.params.id));
    if (!task) return res.status(404).json({ error: 'Task олдсонгүй' });
    res.json(task);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /api/tasks:
 *   post:
 *     summary: Шинэ даалгавар үүсгэх
 *     tags: [Tasks]
 */
router.post('/', validateCreateTask, (req, res, next) => {
  try {
    const task = model.createTask(req.body);
    res.status(201).json(task);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /api/tasks/{id}:
 *   put:
 *     summary: Даалгавар засах
 *     tags: [Tasks]
 */
router.put('/:id', validateUpdateTask, (req, res, next) => {
  try {
    const existing = model.getTaskById(Number(req.params.id));
    if (!existing) return res.status(404).json({ error: 'Task олдсонгүй' });
    const updated = model.updateTask(Number(req.params.id), req.body);
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

/**
 * @swagger
 * /api/tasks/{id}:
 *   delete:
 *     summary: Даалгавар устгах
 *     tags: [Tasks]
 */
router.delete('/:id', (req, res, next) => {
  try {
    const deleted = model.deleteTask(Number(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Task олдсонгүй' });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
