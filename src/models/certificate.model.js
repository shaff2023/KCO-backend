import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Certificate = sequelize.define("Certificate", {
  course_id: DataTypes.INTEGER,
  user_id: DataTypes.INTEGER,
  serial_number: DataTypes.STRING,
  score: DataTypes.INTEGER,
  file_path: DataTypes.STRING,
});

export default Certificate;
