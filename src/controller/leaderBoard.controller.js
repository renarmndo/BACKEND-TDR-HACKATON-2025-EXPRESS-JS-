import { LeaderBoardService } from "../service/leaderboard.service.js";
export class LeaderboardController {
  static async getLeaderBoard(req, res) {
    try {
      const leaderboard = await LeaderBoardService.getLeaderBoard();
      return res.status(200).json({
        msg: "Leaderboard Berhasil diambil",
        data: leaderboard,
      });
    } catch (error) {
      console.info(error);
      return res.status(500).json({
        msg: "terjadi Kesalahan Pada Server",
      });
    }
  }
}
