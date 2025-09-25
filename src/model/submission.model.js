import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class SubmissionModel extends Model {}

SubmissionModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    challengesId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "m_challenges",
        key: "id",
      },
    },
    userId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "m_users",
        key: "id",
      },
    },
    submissionUrl: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("pending", "approved", "rejected"),
      defaultValue: "pending",
    },
    pointsAwarded: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
    },
    reviewedBy: {
      type: DataTypes.UUID,
      references: {
        model: "m_users",
        key: "id",
      },
    },
  },
  {
    sequelize,
    modelName: "Submission",
    tableName: "m_submission",
    timestamps: true,
  }
);

export default SubmissionModel;
