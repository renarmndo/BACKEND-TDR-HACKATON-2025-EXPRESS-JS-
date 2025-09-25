import { DataTypes, Model } from "sequelize";
import sequelize from "../config/sequelize.js";

class UserModel extends Model {}

UserModel.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4,
    },
    namaLengkap: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    noTelepon: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        len: [10, 13],
        isNumeric: true,
      },
    },
    tanggalLahir: {
      type: DataTypes.DATE,
      allowNull: false,
      validate: {
        isDate: true,
      },
    },
    kota: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
    },
    avatarUrl: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    verifikasiStatus: {
      type: DataTypes.ENUM("active", "pending", "banned", "rejected"),
      defaultValue: "pending",
    },
    verifikasiNotes: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    fotoSim: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    alasanBergabung: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    mediaSosial: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    verfifiedBy: {
      type: DataTypes.UUID,
      allowNull: true,
    },
    verifiedAt: {
      type: DataTypes.DATE,
      allowNull: true,
    },
  },
  {
    sequelize,
    tableName: "m_users",
    modelName: "User",
    timestamps: true,
  }
);

export default UserModel;
