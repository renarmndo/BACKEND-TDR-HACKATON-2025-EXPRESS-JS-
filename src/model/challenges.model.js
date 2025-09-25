import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class ChallangesModel extends Model {}

ChallangesModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    title: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    startDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    endDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    status: {
      type: DataTypes.ENUM("active", "inactive", "archived"),
      defaultValue: "inactive",
    },
    adminId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "m_users",
        key: "id",
      },
    },
    bannerUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "Challenge",
    tableName: "m_challenges",
    timestamps: true,
  }
);

export default ChallangesModel;
