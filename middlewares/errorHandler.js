const errorHandler = (err, req, res, next) => {
  const statusCode =
    res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;

  //what we are sending
  res.status(statusCode).json({
    message: err.message,
    stack: err.stack,
  });
};
module.exports = errorHandler;
