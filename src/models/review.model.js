import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Review = sequelize.define("Review", {
  course_id: DataTypes.INTEGER,
  user_id: DataTypes.INTEGER,
  rating: DataTypes.INTEGER,
  review: DataTypes.TEXT,
});

export default Review;
