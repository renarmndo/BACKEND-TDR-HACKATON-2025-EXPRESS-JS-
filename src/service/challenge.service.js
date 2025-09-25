import ChallangesModel from "../model/challenges.model.js";
import { CustomError } from "../utils/CustomError.utils.js";
import { Op } from "sequelize";

export class ChallengeServices {
  static async create(data) {
    try {
      const { title, description, startDate, endDate, adminId, bannerUrl } =
        data;
      const now = new Date();

      if (new Date(endDate) <= now) {
        throw new CustomError(
          "End date sudah lewat, tidak bisa membuat challenge.",
          400
        );
      }

      const challenge = await ChallangesModel.create({
        title,
        description,
        startDate,
        endDate,
        adminId,
        bannerUrl,
        status: "inactive",
      });

      return challenge;
    } catch (error) {
      console.error(error);
      throw error;
    }
  }

  static async getChallenges(status) {
    const where = {};

    if (status) {
      where.status = status.toLowerCase();
    }

    return await ChallangesModel.findAndCountAll({
      where,
      order: [["createdAt", "DESC"]],
      limit: 20,
    });
  }
}
