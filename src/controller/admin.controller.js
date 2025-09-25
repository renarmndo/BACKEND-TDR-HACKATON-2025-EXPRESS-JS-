import ChallangesModel from "../model/challenges.model.js";
import SubmissionModel from "../model/submission.model.js";
import UserModel from "../model/user.model.js";
import { AdminService } from "../service/admin.service.js";
import { CustomError } from "../utils/CustomError.utils.js";

export class AdminController {
  static async getUserByInactive(req, res) {
    try {
      // Ambil dari query (lebih umum untuk pagination)
      const { page = "1", limit = "20" } = req.query;

      const pageNumber = parseInt(page, 10);
      const limitNumber = parseInt(limit, 10);

      const result = await AdminService.getPendingUsers({
        page: isNaN(pageNumber) ? 1 : pageNumber,
        limit: isNaN(limitNumber) ? 20 : limitNumber,
      });

      res.status(200).json({
        success: true,
        msg: "Berhasil ambil data pending users",
        data: result,
      });
    } catch (error) {
      console.info(error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode || 500).json({
          msg: error.message || "Terjadi Kesalahan Pada Server",
        });
      }
    }
  }

  // handler untuk patch
  static async changeUserVerification(req, res) {
    try {
      const { userId } = req.params;
      const { status, verifikasiNotes } = req.body;
      const adminId = req.user.id;

      if (!status || !["active", "rejected"].includes(status)) {
        return res.status(400).json({
          msg: "Nilai 'status' tidak valid, Gunakan active atau rejected",
        });
      }

      if (status === "rejected" && !verifikasiNotes) {
        return res.status(400).json({
          msg: "Jika Ditolak, Notes Wajib Diisi!",
        });
      }

      const result = await AdminService.updateUserVerification(userId, {
        newStatus: status,
        adminId: adminId,
        notes: verifikasiNotes,
      });

      if (result.error) {
        return res.status(result.status).json({ message: result.message });
      }

      res.status(200).json({
        msg: "User Berhasil diverifikasi",
        data: result.data,
      });
    } catch (error) {
      console.info(error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode || 500).json({
          msg: error.message || "Terjadi Kesalahan Pada Server",
        });
      }
    }
  }

  static async getAlluser(req, res) {
    try {
      const statistik = await AdminService.getAllAnggota();

      res.status(200).json({
        data: statistik,
      });
    } catch (error) {
      console.info(error);
      return res.status(500).json({
        msg: "Terjadi Kesalahan Pada Server",
      });
    }
  }

  // Controller
  static async getUserByActive(req, res) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const statistik = await AdminService.getUserActive(page, limit);

      if (statistik.length === 0) {
        return res.status(404).json({
          msg: "Tidak ada user aktif",
        });
      }

      res.status(200).json({
        data: statistik,
        page,
        limit,
        count: statistik.length,
      });
    } catch (error) {
      console.info(error);
      return res.status(500).json({
        msg: "Terjadi Kesalahan Pada Server",
      });
    }
  }

  static async getAllSubmission(req, res) {
    try {
      const getAllSubmissions = await SubmissionModel.findAll({
        include: [
          {
            model: UserModel,
            as: "Participant", // sesuai relasi
            attributes: ["id", "namaLengkap", "username"],
          },
          {
            model: ChallangesModel,
            as: "Challenge", // sesuai relasi
            attributes: ["id", "title", "description"],
            where: { status: "active" },
          },
          {
            model: UserModel,
            as: "Reviewer", // kalau mau ambil reviewer juga
            attributes: ["id", "namaLengkap"],
          },
        ],
      });

      res.status(200).json({
        success: true,
        msg: "Berhasil ambil semua submissions",
        data: getAllSubmissions,
      });
    } catch (error) {
      console.error("🔥 Error getAllSubmission:", error);
      res.status(500).json({
        success: false,
        msg: "Gagal ambil data submissions",
        error: error.message,
      });
    }
  }

  static async getAllChallenges(req, res) {
    try {
      const arcivedModel = await ChallangesModel.findAll({
        where: {
          status: "archived",
        },
        order: [["endDate", "DESC"]],
      });

      res.status(200).json({
        msg: "Berhasil Mendapatkan semua event",
        data: arcivedModel,
      });
    } catch (error) {
      console.info(error);
      return res.status(500).json({
        msg: "Terjadi Kesalahan pada Sistem",
      });
    }
  }
}
