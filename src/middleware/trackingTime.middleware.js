import cron from "node-cron";
import { Op } from "sequelize";
import ChallangesModel from "../model/challenges.model.js";

export const updateStatus = async () => {
  try {
    const now = new Date();

    // 1. Challenge inactive → active
    const challengesToActive = await ChallangesModel.findAll({
      where: {
        status: "inactive",
        startDate: { [Op.lte]: now },
      },
    });

    if (challengesToActive.length > 0) {
      const idsToActive = challengesToActive.map((c) => c.id);
      await ChallangesModel.update(
        { status: "active" },
        { where: { id: { [Op.in]: idsToActive } } }
      );
      console.info(`Activated ${idsToActive.length} challenges.`);
    }

    // 2. Challenge active → archived (selesai)
    const challengesToFinish = await ChallangesModel.findAll({
      where: {
        status: "active",
        endDate: { [Op.lte]: now },
      },
    });

    if (challengesToFinish.length > 0) {
      const idsToFinish = challengesToFinish.map((c) => c.id);
      await ChallangesModel.update(
        { status: "archived" }, // ✅ perbaikan: ganti active → archived
        { where: { id: { [Op.in]: idsToFinish } } }
      );
      console.info(`Archived ${idsToFinish.length} challenges.`);
    }
  } catch (error) {
    console.error("Cron job error:", error);
  }
};

const challengesSchedule = cron.schedule("* * * * *", updateStatus, {
  scheduled: true,
  timezone: "Asia/Jakarta",
});

export default challengesSchedule;
