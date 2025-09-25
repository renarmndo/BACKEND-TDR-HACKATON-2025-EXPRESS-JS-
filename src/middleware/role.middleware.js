export const authorizedRole = (allowedRole) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role) {
      success: false;
      msg: "Akses Ditolak";
    }
    const userRole = req.user.role;

    // check apakah role pengguna ada didalam daftar role
    if (allowedRole.includes(userRole)) {
      next();
    } else {
      res.status(403).json({
        success: false,
        msg: "Akses Ditolak",
      });
    }
  };
};
