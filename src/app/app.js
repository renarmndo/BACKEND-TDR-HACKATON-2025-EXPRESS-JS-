import express from "express";
import cors from "cors";
import UserRoutes from "../routes/user.routes.js";
import AdminRoutes from "../routes/admin.routes.js";
import challengesScedule from "../middleware/trackingTime.middleware.js";

const app = express();

// middlewarea

app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));

challengesScedule.start();

// routes
app.use("/api", UserRoutes);
app.use("/api", AdminRoutes);

// app.get("/", async (req, res) => {
//   res.send("hello rendani");
// });

export default app;
