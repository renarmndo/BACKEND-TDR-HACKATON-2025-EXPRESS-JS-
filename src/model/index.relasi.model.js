import UserModel from "./user.model.js";
import SubmissionModel from "./submission.model.js";
import ChallangesModel from "./challenges.model.js";

UserModel.hasMany(ChallangesModel, {
  foreignKey: "adminId",
  as: "ChallengeAdmin",
});

ChallangesModel.belongsTo(UserModel, { foreignKey: "adminId", as: "Creator" });

// satu challenge bisa memiliki banyak submission
ChallangesModel.hasMany(SubmissionModel, {
  foreignKey: "chalengesId",
  as: "Submissions",
});

SubmissionModel.belongsTo(ChallangesModel, {
  foreignKey: "chalengesId",
  as: "Challenge",
});

// user partisipasi
UserModel.hasMany(SubmissionModel, {
  foreignKey: "userId",
  as: "UserSubmissions",
});

SubmissionModel.belongsTo(UserModel, {
  foreignKey: "userId",
  as: "Participant",
});

// siapa yang memberikan nilai
UserModel.hasMany(SubmissionModel, {
  foreignKey: "reviewedBy",
  as: "ReviedSubmissions",
});
SubmissionModel.belongsTo(UserModel, {
  foreignKey: "reviewedBy",
  as: "Reviewer",
});

export { UserModel, SubmissionModel, ChallangesModel };
