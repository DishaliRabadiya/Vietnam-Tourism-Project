const getAdminDashboard = (req, res) => {
  res.status(200).json({
    message: "Welcome to Admin Dashboard",
    user: req.user,
  });
};

module.exports = {
  getAdminDashboard,
};