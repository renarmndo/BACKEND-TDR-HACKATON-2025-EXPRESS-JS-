import e from "express";
import UserModel from "../model/user.model.js";
import { BadRequest, NotFoundError } from "../utils/CustomError.utils.js";
import { Op } from "sequelize";

export class AdminService {
  static async getPendingUsers({ page = 1, limit = 20 }) {
    const offset = (page - 1) * limit;
    try {
      const { count, rows } = await UserModel.findAndCountAll({
        where: {
          [Op.and]: [{ role: "user" }, { verifikasiStatus: "pending" }],
        },
        attributes: {
          exclude: ["password"],
        },
        limit,
        offset,
        order: [["createdAt", "ASC"]],
      });

      return {
        total: count,
        page,
        totalPage: Math.ceil(count / limit),
        data: rows,
      };
    } catch (error) {
      throw error;
    }
  }
  // Service
  static async getUserActive(page = 1, limit = 10) {
    const offset = (page - 1) * limit;
    try {
      const userActive = await UserModel.findAll({
        where: {
          verifikasiStatus: "active",
          role: "user",
        },
        limit, // gunakan parameter, jangan hardcode
        offset,
      });

      return userActive; // biarin return array (bisa kosong)
    } catch (error) {
      console.info(error);
      throw error;
    }
  }

  static async updateUserVerification(userId, { newStatus, adminId, notes }) {
    try {
      const userToVerify = await UserModel.findByPk(userId);

      // cek apakah user target tidak ada
      if (!userToVerify) {
        throw new NotFoundError("User Tidak Ditemukan");
      }

      // admin tidak bisa mengubah status admin melalui endpoint ini
      if (userToVerify.role === "admin") {
        throw new BadRequest("Tidak dapat mengubah status sesama admin");
      }

      // update field yang relevan
      userToVerify.verifikasiStatus = newStatus;
      userToVerify.verfifiedBy = adminId;
      userToVerify.verifiedAt = new Date();
      userToVerify.verifikasiNotes = notes || null;

      await userToVerify.save();

      const userObject = userToVerify.get({ plain: true });
      delete userObject.password;

      return { data: userObject };
    } catch (error) {
      throw error;
    }
  }

  static async getAllAnggota() {
    try {
      const tujuhHariLalu = new Date();
      tujuhHariLalu.setDate(tujuhHariLalu.getDate() - 7);

      // menghutng total anggota
      const totalAnggota = await UserModel.count({
        where: {
          role: "user",
        },
      });

      // 2.hitung anggota baru
      const anggotaBaru = await UserModel.count({
        where: {
          role: "user",
          createdAt: {
            [Op.gte]: tujuhHariLalu,
          },
        },
      });

      return { total_anggota: totalAnggota, baru_minggu_ini: anggotaBaru };
    } catch (error) {
      console.info(error);
      throw error;
    }
  }

  static async createUserAdmin() {}
}
