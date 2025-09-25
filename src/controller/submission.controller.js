import { SubmissionService } from "../service/submission.service.js";
import { CustomError } from "../utils/CustomError.utils.js";

export class SubmissionController {
  static async createSubmission(req, res) {
    // ambil challneged id
    try {
      const { challengesId } = req.params;
      const { submissionUrl } = req.body;

      // ambil userId
      const userId = req.user.id;

      if (!challengesId) {
        return res.status(400).json({ msg: "Challenge ID wajib diisi" });
      }

      if (!submissionUrl) {
        return res.status(400).json({ msg: "Submission URL wajib diisi" });
      }

      const newsSubmission = await SubmissionService.submit({
        userId,
        challengesId,
        submissionUrl,
      });

      res.status(201).json({
        msg: "Submission Berhasil dikirim, Mohon Menunggu sedang dalam review",
        data: newsSubmission,
      });
    } catch (error) {
      console.info(error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode || 500).json({
          msg: error.message || "Terjadi Kesalahan pada Server",
        });
      }
    }
  }

  static async getMySubmissions(req, res) {
    try {
      const userId = req.user.id; // ✅ langsung dari token (authMiddleware)

      const submissions = await SubmissionService.getSubmissionsByUser(userId);

      return res.status(200).json({
        msg: "Data Berhasil Didapatkan",
        data: { submissions },
      });
    } catch (error) {
      console.error(error);

      if (error instanceof CustomError) {
        return res.status(error.statusCode || 500).json({ msg: error.message });
      }

      return res.status(500).json({ msg: "Terjadi Kesalahan pada Server" });
    }
  }

  static async updateSubmission(req, res) {
    try {
      const { submissionId } = req.params;
      const { submissionUrl } = req.body;
      const userId = req.user.id;

      if (!submissionUrl) {
        return res.status(400).json({
          msg: "Url Wajib Diisi",
        });
      }

      const updatedSubmission = await SubmissionService.editSubmission({
        submissionId,
        userId,
        newUrl: submissionUrl,
      });

      res.status(200).json({
        msg: "Submission Berhasil Dirubah",
        data: updatedSubmission,
      });
    } catch (error) {
      console.info(error);
      if (error instanceof CustomError) {
        return res.status(error.statusCode || 500).json({
          msg: error.message,
        });
      }
    }
  }

  static async reviewSubmissions(req, res) {
    try {
      const { submissionId } = req.params;
      const adminId = req.user.id;
      const { points } = req.body;

      const updated = await SubmissionService.assignPoints({
        submissionId,
        points,
        adminId,
      });

      return res.status(200).json({
        msg: "Nilai berhasil diberikan",
        data: updated,
      });
    } catch (error) {
      if (error instanceof CustomError) {
        return res.status(error.statusCode).json({
          msg: error.message,
        });
      }
    }
  }
}
