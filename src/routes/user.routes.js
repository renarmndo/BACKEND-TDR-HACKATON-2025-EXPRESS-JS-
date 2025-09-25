import express from "express";
import { UserController } from "../controller/user.controller.js";
import { registerSchema } from "../validator/user.validator.js";
import { validate } from "../middleware/register.validate.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
import { ChallengeController } from "../controller/challenge.controller.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { authorizedRole } from "../middleware/role.middleware.js";
import { SubmissionController } from "../controller/submission.controller.js";
import { LeaderboardController } from "../controller/leaderBoard.controller.js";

const routes = express.Router();

//routes
routes.post(
  "/register",
  upload.single("fotoSim"),
  validate(registerSchema),
  UserController.userRegister
);

// login
routes.post("/login", UserController.userLogin);

routes.get("/users/challenges", ChallengeController.getChallengenUser);

// create submissions
// sebelumnya mungkin: "/submissions/:challengId"
routes.post(
  "/submissions/:challengesId", // ✅ betul
  authMiddleware,
  SubmissionController.createSubmission
);

// update submission
routes.patch(
  "/submissions/:submissionId",
  authMiddleware,
  SubmissionController.updateSubmission
);

// get data submissions
routes.get(
  "/submissions",
  authMiddleware,
  SubmissionController.getMySubmissions
);

// leaderboard
routes.get("/leaderboard", LeaderboardController.getLeaderBoard);

// getprofile
routes.get("/profile", authMiddleware, UserController.getProfile);

export default routes;
