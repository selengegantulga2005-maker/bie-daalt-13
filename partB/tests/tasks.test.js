const request = require('supertest');
const app = require('../src/app');
const { closeDb } = require('../src/database');
const fs = require('fs');
const path = require('path');

// Тест DB тусдаа файл ашиглана
process.env.NODE_ENV = 'test';

afterAll(() => {
  closeDb();
  // Тест DB устгах
  const testDb = path.join(__dirname, '..', 'data', 'tasks.db');
  if (fs.existsSync(testDb)) fs.unlinkSync(testDb);
});

describe('GET /health', () => {
  it('should return status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('POST /api/tasks', () => {
  it('should create a task with valid data', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Шинэ даалгавар', priority: 'high' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Шинэ даалгавар');
    expect(res.body.priority).toBe('high');
    expect(res.body.status).toBe('todo');
    expect(res.body.id).toBeDefined();
  });

  it('should return 400 when title is missing', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ priority: 'low' });
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('should return 400 when title is empty string', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: '   ' });
    expect(res.status).toBe(400);
  });

  it('should return 400 when status is invalid', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test', status: 'invalid-status' });
    expect(res.status).toBe(400);
  });

  it('should return 400 when priority is invalid', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test', priority: 'urgent' });
    expect(res.status).toBe(400);
  });

  it('should trim whitespace from title', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: '  Цэвэрлэх  ' });
    expect(res.status).toBe(201);
    expect(res.body.title).toBe('Цэвэрлэх');
  });
});

describe('GET /api/tasks', () => {
  it('should return array of tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should filter tasks by status', async () => {
    await request(app).post('/api/tasks').send({ title: 'Done task', status: 'done' });
    const res = await request(app).get('/api/tasks?status=done');
    expect(res.status).toBe(200);
    res.body.forEach(task => expect(task.status).toBe('done'));
  });

  it('should search tasks by title', async () => {
    await request(app).post('/api/tasks').send({ title: 'Уншлага хийх' });
    const res = await request(app).get('/api/tasks?search=Уншлага');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });
});

describe('GET /api/tasks/:id', () => {
  it('should return 404 for non-existent task', async () => {
    const res = await request(app).get('/api/tasks/99999');
    expect(res.status).toBe(404);
  });

  it('should return task by id', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'ID тест' });
    const res = await request(app).get(`/api/tasks/${created.body.id}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('ID тест');
  });
});

describe('PUT /api/tasks/:id', () => {
  it('should update task status', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'Засах тест' });
    const res = await request(app)
      .put(`/api/tasks/${created.body.id}`)
      .send({ status: 'done' });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('done');
  });

  it('should return 404 when updating non-existent task', async () => {
    const res = await request(app).put('/api/tasks/99999').send({ status: 'done' });
    expect(res.status).toBe(404);
  });
});

describe('DELETE /api/tasks/:id', () => {
  it('should delete existing task', async () => {
    const created = await request(app).post('/api/tasks').send({ title: 'Устгах тест' });
    const res = await request(app).delete(`/api/tasks/${created.body.id}`);
    expect(res.status).toBe(204);
  });

  it('should return 404 when deleting non-existent task', async () => {
    const res = await request(app).delete('/api/tasks/99999');
    expect(res.status).toBe(404);
  });
});

describe('GET /api/tasks/stats', () => {
  it('should return stats object', async () => {
    const res = await request(app).get('/api/tasks/stats');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('total');
    expect(res.body).toHaveProperty('done');
    expect(res.body).toHaveProperty('inProgress');
    expect(res.body).toHaveProperty('overdue');
  });
});
