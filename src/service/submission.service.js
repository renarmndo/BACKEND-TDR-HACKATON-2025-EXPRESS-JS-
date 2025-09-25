import ChallangesModel from "../model/challenges.model.js";
import { CustomError } from "../utils/CustomError.utils.js";
import SubmissionModel from "../model/submission.model.js";

export class SubmissionService {
  static async submit({ userId, challengesId, submissionUrl }) {
    try {
      // validasi apakah chalange sedanf aktive atau tidak
      const challange = await ChallangesModel.findOne({
        where: { id: challengesId, status: "active" },
      });

      if (!challange) {
        throw new CustomError("Challenge Tidak Ditemukan", 400);
      }

      // validasi
      const exisitingSubmission = await SubmissionModel.findOne({
        where: {
          userId: userId,
          challengesId: challange.id,
        },
      });

      if (exisitingSubmission) {
        throw new CustomError(
          "Anda Sudah Pernah mengirimkan submission untuk challenge ini"
        );
      }

      // jika semua valdasi lolos
      const newSubmission = await SubmissionModel.create({
        userId,
        challengesId: challengesId,
        submissionUrl,
      });

      return newSubmission;
    } catch (error) {
      throw error;
    }
  }

  static async getSubmissionsByUser(userId) {
    try {
      const submissions = await SubmissionModel.findAll({
        where: { userId },
        order: [["createdAt", "DESC"]],
        attributes: ["id", "submissionUrl", "status"],
      });

      if (!submissions || submissions.length === 0) {
        throw new CustomError("Submission tidak ditemukan", 404);
      }

      return submissions;
    } catch (error) {
      throw error;
    }
  }

  static async editSubmission({ submissionId, userId, newUrl }) {
    try {
      const submission = await SubmissionModel.findByPk(submissionId);

      if (!submission) {
        throw new CustomError("Submission Tidak Ditemukan", 404);
      }

      // validasi status
      if (submission.status !== "pending") {
        throw new CustomError(
          "Submission Ini Sudah dinilai dan tidak bisa dirubah!"
        );
      }

      // jika semua validasi valid
      submission.submissionUrl = newUrl;
      await submission.save();

      return submission;
    } catch (error) {
      throw error;
    }
  }

  static async assignPoints({ submissionId, points, adminId }) {
    try {
      const submission = await SubmissionModel.findByPk(submissionId);
      if (!submission) {
        throw new CustomError("Submission Tidak Ditemukan", 400);
      }

      // updated field
      submission.pointsAwarded = points;
      submission.status = "approved";
      submission.reviewedBy = adminId;

      await submission.save();

      return submission;
    } catch (error) {
      console.info(error);
      throw error;
    }
  }
}
