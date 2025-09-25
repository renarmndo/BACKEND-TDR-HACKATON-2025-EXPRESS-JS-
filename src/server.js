import app from "./app/app.js";
import dotenv from "dotenv";
import sequelize from "./config/sequelize.js";
// import UserModel from "./model/user.model.js";
// import {
//   UserModel,
//   SubmissionModel,
//   ChallangesModel,
// } from "./model/index.relasi.model.js";

dotenv.config({ debugger: false });

const port = process.env.PORT;

async function startConnection() {
  try {
    // buat tabel
    // await sequelize.sync({ alter: true });
    // console.info(`Tabel Berhasil Dibuat`);

    // database
    await sequelize.authenticate();
    console.info(`Database Connected Successfully`);

    // server
    app.listen(port, () => {
      console.info(`Server Running in http://localhost:${port}`);
    });
  } catch (error) {
    console.info(error);
    console.info("Server Stoped");
  }
}

startConnection();
