import sequelize from "../config/database.js";
import User from "./user.model.js";
import Course from "./course.model.js";
import Category from "./category.model.js";
import Cart from "./cart.model.js";
import Review from "./review.model.js";
import Video from "./video.model.js";
import Exam from "./exam.model.js";
import ExamScore from "./examScore.model.js";
import Pretest from "./pretest.model.js";
import Certificate from "./certificate.model.js";
import Showcase from "./showcase.model.js";
import Transaction from "./transaction.model.js";
import TransactionDetail from "./transactionDetail.model.js";

//  Relasi
User.hasMany(Course, { foreignKey: "user_id" });
Course.belongsTo(User, { foreignKey: "user_id" });

Category.hasMany(Course, { foreignKey: "category_id" });
Course.belongsTo(Category, { foreignKey: "category_id" });

Course.hasMany(Video, { foreignKey: "course_id" });
Video.belongsTo(Course, { foreignKey: "course_id" });

Course.hasMany(Exam, { foreignKey: "course_id" });
Exam.belongsTo(Course, { foreignKey: "course_id" });

Course.hasMany(Review, { foreignKey: "course_id" });
Review.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(Review, { foreignKey: "user_id" });
Review.belongsTo(User, { foreignKey: "user_id" });

Course.hasMany(Cart, { foreignKey: "course_id" });
Cart.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(Cart, { foreignKey: "user_id" });
Cart.belongsTo(User, { foreignKey: "user_id" });

Course.hasMany(Certificate, { foreignKey: "course_id" });
Certificate.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(Certificate, { foreignKey: "user_id" });
Certificate.belongsTo(User, { foreignKey: "user_id" });

Transaction.hasMany(TransactionDetail, { foreignKey: "transaction_id" });
TransactionDetail.belongsTo(Transaction, { foreignKey: "transaction_id" });

Course.hasMany(TransactionDetail, { foreignKey: "course_id" });
TransactionDetail.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(Showcase, { foreignKey: "user_id" });
Showcase.belongsTo(User, { foreignKey: "user_id" });

Course.hasMany(Showcase, { foreignKey: "course_id" });
Showcase.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(ExamScore, { foreignKey: "user_id" });
ExamScore.belongsTo(User, { foreignKey: "user_id" });

Course.hasMany(ExamScore, { foreignKey: "course_id" });
ExamScore.belongsTo(Course, { foreignKey: "course_id" });

User.hasMany(Pretest, { foreignKey: "user_id" });
Pretest.belongsTo(User, { foreignKey: "user_id" });

Course.hasMany(Pretest, { foreignKey: "course_id" });
Pretest.belongsTo(Course, { foreignKey: "course_id" });

await sequelize.sync({ alter: true });

export {
  sequelize,
  User,
  Course,
  Category,
  Cart,
  Review,
  Video,
  Exam,
  ExamScore,
  Pretest,
  Certificate,
  Showcase,
  Transaction,
  TransactionDetail,
};
