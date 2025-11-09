import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Showcase = sequelize.define("Showcase", {
  user_id: DataTypes.INTEGER,
  course_id: DataTypes.INTEGER,
  title: DataTypes.STRING,
  link: DataTypes.STRING,
  cover: DataTypes.STRING,
  description: DataTypes.TEXT,
});

export default Showcase;
