import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        success: false,
        msg: "Token Tidak Ditemukan",
      });
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        success: false,
        msg: "Format token tidak valid",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_TOKEN);

    req.user = decoded;

    next();
  } catch (error) {
    console.info(error);
    return res.status(500).json({
      success: false,
      msg: "terjadi kesalahan pada server",
    });
  }
};
