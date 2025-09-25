import { ChallengeServices } from "../service/challenge.service.js";
import { CustomError } from "../utils/CustomError.utils.js";

export class ChallengeController {
  static async createController(req, res) {
    try {
      const adminId = req.user.id;
      const { title, description, startDate, endDate } = req.body;

      if (!title) {
        return res.status(400).json({
          msg: "Title Tidak Boleh Kosong",
        });
      }

      if (!startDate || !endDate) {
        return res.status(400).json({
          msg: "Masukkan Tanggal Mulai dan Tanggal Selesai",
        });
      }

      if (!description) {
        return res.status(400).json({
          msg: "Deskripsi Tidak Boleh Kosong",
        });
      }
      let bannerUrl = null;
      if (req.file) {
        bannerUrl = `${req.protocol}://${req.get("host")}/uploads/${
          req.file.filename
        }`;
      }

      const start = new Date(startDate);
      const end = new Date(endDate);

      if (start >= end) {
        return res.status(400).json({
          msg: "Pengaturan Waktu Tidak Tepat",
        });
      }

      const createChallenge = await ChallengeServices.create({
        title,
        description,
        startDate,
        endDate,
        adminId,
        bannerUrl,
      });

      res.status(201).json({
        success: true,
        msg: createChallenge,
      });
    } catch (error) {
      console.info(error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({
          msg: error.message,
        });
      }
    }
  }

  static async getChallengenUser(req, res) {
    try {
      const { status } = req.query;

      // default status ke "active"
      const statusFilter = status ? status.toLowerCase() : "active";

      const { count, rows } = await ChallengeServices.getChallenges(
        statusFilter
      );

      if (count === 0) {
        return res
          .status(404)
          .json({ msg: `Tidak ada challenge dengan status ${statusFilter}` });
      }

      return res.status(200).json({
        success: true,
        count,
        data: rows.map((challenge) => ({
          id: challenge.id,
          title: challenge.title,
          description: challenge.description,
          startDate: challenge.startDate,
          endDate: challenge.endDate,
          status: challenge.status,
        })),
      });
    } catch (error) {
      console.error(error);
      return res.status(500).json({
        msg: "Terjadi Kesalahan Pada Server",
      });
    }
  }
}
