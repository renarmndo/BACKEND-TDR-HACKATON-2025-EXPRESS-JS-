import { Op } from "sequelize";
import UserModel from "../model/user.model.js";
// IMPROVEMENT: Impor semua error yang dibutuhkan.
// Asumsikan Anda punya UnauthorizedError, jika tidak, BadRequest juga bisa digunakan untuk login.
import { BadRequest, UnauthorizedError } from "../utils/CustomError.utils.js";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

// BEST PRACTICE: Validasi variabel environment saat aplikasi start.
if (!process.env.JWT_TOKEN || !process.env.JWT_EXPIRES_IN) {
  console.error(
    "FATAL ERROR: JWT_TOKEN and JWT_EXPIRES_IN must be defined in .env"
  );
  process.exit(1);
}

export class UserService {
  static async register(data) {
    const {
      namaLengkap,
      email,
      password,
      username,
      noTelepon,
      tanggalLahir,
      kota,
      alasanBergabung,
      fotoSim,
      mediaSosial,
    } = data;

    // --- PERFORMA OPTIMIZATION ---
    // Cek semua data unik (email, username, noTelepon) dalam SATU KALI query database.
    const existingUser = await UserModel.findOne({
      where: {
        [Op.or]: [
          { email: email },
          { username: username },
          { noTelepon: noTelepon },
        ],
      },
    });

    // Berikan pesan error yang spesifik berdasarkan data yang sudah ada.
    if (existingUser) {
      if (existingUser.email === email) {
        throw new BadRequest("Email sudah terdaftar");
      }
      if (existingUser.username === username) {
        throw new BadRequest("Username sudah digunakan, gunakan username lain");
      }
      if (existingUser.noTelepon === noTelepon) {
        throw new BadRequest("No Telepon sudah pernah didaftarkan");
      }
    }

    // Hash password sebelum disimpan
    const hashedPassword = await bcryptjs.hash(password, 10);

    const newUser = await UserModel.create({
      namaLengkap,
      email,
      password: hashedPassword,
      username,
      noTelepon,
      tanggalLahir,
      kota,
      fotoSim,
      avatarUrl:
        "https://png.pngtree.com/png-vector/20250512/ourmid/pngtree-default-avatar-profile-icon-vector-png-image_16213769.png",
      alasanBergabung,
      mediaSosial,
    });

    // Hapus password dari objek yang dikembalikan
    const userJson = newUser.toJSON();
    delete userJson.password;
    return userJson;
  }

  static async login(data) {
    const { email, password } = data;

    const user = await UserModel.findOne({
      where: { email },
    });

    const isPasswordValid = user
      ? await bcryptjs.compare(password, user.password)
      : false;

    if (!user || !isPasswordValid) {
      // Gunakan UnauthorizedError (401) atau BadRequest (400) untuk kegagalan login.
      throw new UnauthorizedError("Email atau password salah");
    }

    // --- BUG FIX ---
    // Gunakan 'namaLengkap' dari objek user, bukan 'name' yang tidak ada.
    const payload = {
      id: user.id,
      email: user.email,
      name: user.namaLengkap, // <-- FIX: Menggunakan field yang benar
      role: user.role,
    };

    const secretKey = process.env.JWT_TOKEN;
    const expiresIn = process.env.JWT_EXPIRES_IN;

    const token = jwt.sign(payload, secretKey, { expiresIn });

    const userJSON = user.toJSON();
    delete userJSON.password;

    return { token, user: userJSON };
  }

  static async getProfile(userId) {
    try {
      const user = await UserModel.findOne({
        where: { id: userId },
        attributes: [
          "id",
          "namaLengkap",
          "email",
          "username",
          "noTelepon",
          "tanggalLahir",
          "kota",
          "role",
          "avatarUrl",
          "verifikasiStatus",
          "createdAt",
        ],
      });

      return user;
    } catch (error) {
      console.error("Error getProfile:", error);
      throw new Error("Gagal mengambil profil user");
    }
  }
}
