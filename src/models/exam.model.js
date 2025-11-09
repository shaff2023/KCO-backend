import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Exam = sequelize.define("Exam", {
  course_id: DataTypes.INTEGER,
  slug: DataTypes.STRING,
  question: DataTypes.TEXT,
  option1: DataTypes.STRING,
  option2: DataTypes.STRING,
  option3: DataTypes.STRING,
  option4: DataTypes.STRING,
  correct_answer: DataTypes.STRING,
  pertama: DataTypes.STRING,
  soal: DataTypes.STRING,
  time_taken: DataTypes.INTEGER,
  answer: DataTypes.STRING,
});

export default Exam;
