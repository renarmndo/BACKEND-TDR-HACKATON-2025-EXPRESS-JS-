import { Sequelize } from "sequelize";
import { SubmissionModel, UserModel } from "../model/index.relasi.model.js";
import { fn, col } from "sequelize";

export class LeaderBoardService {
  static async getLeaderBoard() {
    const leaderboard = await SubmissionModel.findAll({
      attributes: ["userId", [fn("SUM", col("pointsAwarded")), "totalPoints"]],
      include: [
        {
          model: UserModel,
          as: "Participant", // harus sesuai alias belongsTo!
          attributes: ["id", "namaLengkap", "username", "mediaSosial"],
        },
      ],
      group: ["userId", "Participant.id"],
      order: [[fn("SUM", col("pointsAwarded")), "DESC"]],
      raw: false, // biar object User tetap bisa diakses
    });

    return leaderboard;
  }
}
