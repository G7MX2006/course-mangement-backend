const authorize = (...roles) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: "Please login first" });
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "You are not allowed to access this resource" });
  }
  next();
};

export default authorize;
