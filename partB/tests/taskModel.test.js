// taskModel.test.js — Model давхаргын unit тест
process.env.DB_PATH = ':memory:';

const model = require('../src/models/taskModel');

describe('createTask', () => {
  it('should create task with defaults', () => {
    const task = model.createTask({ title: 'Default тест' });
    expect(task.title).toBe('Default тест');
    expect(task.status).toBe('todo');
    expect(task.priority).toBe('medium');
    expect(task.id).toBeGreaterThan(0);
  });

  it('should create task with all fields', () => {
    const task = model.createTask({
      title: 'Бүрэн тест',
      description: 'Тайлбар',
      status: 'in-progress',
      priority: 'high',
      due_date: '2025-06-01',
      label: 'personal'
    });
    expect(task.status).toBe('in-progress');
    expect(task.priority).toBe('high');
    expect(task.label).toBe('personal');
  });
});

describe('getTaskById', () => {
  it('should return task by id', () => {
    const created = model.createTask({ title: 'ID тест' });
    const found = model.getTaskById(created.id);
    expect(found).toBeDefined();
    expect(found.id).toBe(created.id);
  });

  it('should return undefined for non-existent id', () => {
    const found = model.getTaskById(99999);
    expect(found).toBeUndefined();
  });
});

describe('getAllTasks', () => {
  it('should return all tasks', () => {
    const tasks = model.getAllTasks();
    expect(Array.isArray(tasks)).toBe(true);
  });

  it('should filter by status', () => {
    model.createTask({ title: 'Done task', status: 'done' });
    const tasks = model.getAllTasks({ status: 'done' });
    tasks.forEach(t => expect(t.status).toBe('done'));
  });

  it('should filter by priority', () => {
    model.createTask({ title: 'High task', priority: 'high' });
    const tasks = model.getAllTasks({ priority: 'high' });
    tasks.forEach(t => expect(t.priority).toBe('high'));
  });

  it('should search by title', () => {
    model.createTask({ title: 'UniqueSearchTerm task' });
    const tasks = model.getAllTasks({ search: 'UniqueSearchTerm' });
    expect(tasks.length).toBeGreaterThan(0);
    expect(tasks[0].title).toContain('UniqueSearchTerm');
  });
});

describe('updateTask', () => {
  it('should update specified fields only', () => {
    const created = model.createTask({ title: 'Шинэчлэх', priority: 'low' });
    const updated = model.updateTask(created.id, { status: 'done' });
    expect(updated.status).toBe('done');
    expect(updated.priority).toBe('low');
  });

  it('should return unchanged task when no valid fields', () => {
    const created = model.createTask({ title: 'No change' });
    const result = model.updateTask(created.id, {});
    expect(result.title).toBe('No change');
  });
});

describe('deleteTask', () => {
  it('should delete task and return it', () => {
    const created = model.createTask({ title: 'Устгах' });
    const deleted = model.deleteTask(created.id);
    expect(deleted).toBeDefined();
    expect(deleted.id).toBe(created.id);
    const found = model.getTaskById(created.id);
    expect(found).toBeUndefined();
  });

  it('should return null for non-existent task', () => {
    const result = model.deleteTask(99999);
    expect(result).toBeNull();
  });
});

describe('getStats', () => {
  it('should return stats with total and byStatus', () => {
    const stats = model.getStats();
    expect(typeof stats.total).toBe('number');
    expect(Array.isArray(stats.byStatus)).toBe(true);
    expect(typeof stats.overdue).toBe('number');
  });
});
