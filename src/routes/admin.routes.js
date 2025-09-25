import express from "express";
import { authorizedRole } from "../middleware/role.middleware.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { AdminController } from "../controller/admin.controller.js";
import { ChallengeController } from "../controller/challenge.controller.js";
import { upload } from "../middleware/upload.middleware.js";
import { SubmissionController } from "../controller/submission.controller.js";

const routes = express.Router();

routes.get("/users/pending-verification", AdminController.getUserByInactive);

routes.get("/users/active", AdminController.getUserByActive);

// end point untuk update
routes.patch(
  "/users/:userId/verification",
  authMiddleware,
  authorizedRole(["admin"]),
  AdminController.changeUserVerification
);

// chlange
routes.post(
  "/challengen",
  authMiddleware,
  authorizedRole(["admin"]),
  upload.single("bannerUrl"),
  ChallengeController.createController
);

// update points
routes.patch(
  "/submissions/:submissionId/points",
  authMiddleware,
  authorizedRole(["admin"]),
  SubmissionController.reviewSubmissions
);

// get leaderboard

// get countuser
routes.get("/totalUser", AdminController.getAlluser);

// getall submission
routes.get("/allSubmissions", AdminController.getAllSubmission);

routes.get("/tugas", AdminController.getAllChallenges);

routes.get("/user", AdminController.getUserByActive);

export default routes;
