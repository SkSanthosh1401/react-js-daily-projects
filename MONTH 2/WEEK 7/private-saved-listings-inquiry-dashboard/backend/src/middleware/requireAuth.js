function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({
      message: "You must log in",
    });
  }

  next();
}

module.exports = requireAuth;
