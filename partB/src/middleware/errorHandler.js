function errorHandler(err, req, res, next) {
  console.error(`[ERROR] ${err.message}`);

  // SQLite constraint error
  if (err.code === 'SQLITE_CONSTRAINT') {
    return res.status(400).json({ error: 'Өгөгдлийн хязгаарлалт зөрчигдсөн', detail: err.message });
  }

  res.status(err.status || 500).json({
    error: err.message || 'Серверийн алдаа гарлаа',
  });
}

module.exports = errorHandler;
