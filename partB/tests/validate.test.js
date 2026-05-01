const { validateCreateTask, validateUpdateTask } = require('../src/middleware/validate');

// Mock Express req, res, next
function mockReqRes(body) {
  const req = { body };
  const res = {
    status: jest.fn().mockReturnThis(),
    json: jest.fn().mockReturnThis(),
  };
  const next = jest.fn();
  return { req, res, next };
}

describe('validateCreateTask', () => {
  it('should call next() with valid data', () => {
    const { req, res, next } = mockReqRes({ title: 'Тест даалгавар' });
    validateCreateTask(req, res, next);
    expect(next).toHaveBeenCalled();
    expect(res.status).not.toHaveBeenCalled();
  });

  it('should return 400 when title is missing', () => {
    const { req, res, next } = mockReqRes({});
    validateCreateTask(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(next).not.toHaveBeenCalled();
  });

  it('should return 400 when title exceeds 255 chars', () => {
    const { req, res, next } = mockReqRes({ title: 'a'.repeat(256) });
    validateCreateTask(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('should return 400 for invalid due_date', () => {
    const { req, res, next } = mockReqRes({ title: 'Test', due_date: 'not-a-date' });
    validateCreateTask(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
  });

  it('should accept valid ISO due_date', () => {
    const { req, res, next } = mockReqRes({ title: 'Test', due_date: '2025-12-31' });
    validateCreateTask(req, res, next);
    expect(next).toHaveBeenCalled();
  });
});

describe('validateUpdateTask', () => {
  it('should call next() when no fields provided', () => {
    const { req, res, next } = mockReqRes({});
    validateUpdateTask(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  it('should return 400 for invalid status on update', () => {
    const { req, res, next } = mockReqRes({ status: 'completed' });
    validateUpdateTask(req, res, next);
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
