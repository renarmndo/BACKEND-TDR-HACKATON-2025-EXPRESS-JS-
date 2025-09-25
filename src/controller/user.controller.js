import { UserService } from "../service/user.service.js";
import { CustomError } from "../utils/CustomError.utils.js";

export class UserController {
  static async userRegister(req, res) {
    try {
      const data = req.body;

      if (req.file) {
        data.fotoSim = `${req.protocol}://${req.get("host")}/uploads/${
          req.file.filename
        }`;
      }

      const newUser = await UserService.register(data);

      const userResponse = {
        id: newUser.id,
        role: newUser.role,
        isVerifed: newUser.isVerifed,
        status: newUser.status,
        avatarUrl: newUser.avatarUrl,
        createdAt: newUser.createdAt,
      };

      return res.status(201).json({
        success: true,
        msg: "Registrasi Berhasil",
        data: userResponse, // FIX: Kirim objek data yang sudah aman dan terstruktur.
      });
    } catch (error) {
      // IMPROVEMENT: Gunakan console.error untuk melacak error.
      console.error("Error during user registration:", error);

      if (error instanceof CustomError) {
        return res
          .status(error.statusCode || 400) // Default ke 400 untuk error klien
          .json({ success: false, msg: error.message });
      }

      // FIX (BUG KRITIS): Tambahkan blok ini untuk menangani semua error lainnya.
      // Ini mencegah request menggantung (timeout).
      return res
        .status(500)
        .json({ success: false, msg: "Terjadi kesalahan pada server" });
    }
  }

  static async userLogin(req, res) {
    try {
      // IMPROVEMENT: Tidak perlu destructuring di sini.
      const loginData = await UserService.login(req.body);

      // FIX (BUG KRITIS): 'token' tidak terdefinisi sebelumnya.
      // Ambil token dari hasil response service, yaitu 'loginData.token'.
      const token = loginData.token;

      // FIX (KONSISTENSI DATA): Struktur data disesuaikan dengan dokumentasi API.
      // Semua informasi, termasuk token, dimasukkan ke dalam objek 'data'.
      const userResponse = {
        id: loginData.user.id,
        email: loginData.user.email, // Tambahkan email agar lebih informatif
        name: loginData.user.namaLengkap, // Asumsi 'name' adalah 'namaLengkap'
        role: loginData.user.role,
        token: token,
      };

      // FIX (STATUS HTTP): Gunakan 200 OK untuk login yang berhasil, bukan 201 Created.
      return res.status(200).json({
        success: true,
        msg: "Login Berhasil",
        data: userResponse,
      });
    } catch (error) {
      console.error("Error during user login:", error);

      if (error instanceof CustomError) {
        // IMPROVEMENT: Pastikan status code ada, default ke 401 untuk login
        return res
          .status(error.statusCode || 401)
          .json({ success: false, msg: error.message });
      }

      return res
        .status(500)
        .json({ success: false, msg: "Terjadi kesalahan pada server" });
    }
  }

  static async getProfile(req, res) {
    try {
      const userId = req.user.id; // dari middleware auth
      const user = await UserService.getProfile(userId);

      if (!user) {
        return res.status(404).json({ msg: "User tidak ditemukan" });
      }

      res.status(200).json({ data: user });
    } catch (error) {
      res.status(500).json({ msg: "Terjadi kesalahan pada server" });
    }
  }
}
