const errorHandler = (error, req, res, next) => {
  console.error(error);
  if (res.headersSent) return next(error);

  if (error.name === "CastError") {
    return res.status(400).json({ message: "Invalid ID format" });
  }
  if (error.code === 11000) {
    const field = error.keyPattern ? Object.keys(error.keyPattern)[0] : null;
    return res.status(409).json({
      message: field ? `Duplicate value for ${field}` : "This record already exists"
    });
  }
  if (error.name === "ValidationError") {
    const messages = Object.values(error.errors || {}).map((e) => e.message);
    return res.status(400).json({ message: messages.join(", ") || error.message });
  }
  if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
    return res.status(401).json({ message: "Invalid or expired token" });
  }

  const status = error.statusCode || 500;
  const message = status === 500 && process.env.NODE_ENV === "production"
    ? "Internal server error"
    : (error.message || "Internal server error");

  res.status(status).json({ message });
};

export default errorHandler;
