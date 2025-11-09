import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const Video = sequelize.define(
  "Video",
  {
    course_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    episode: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    intro: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    video_code: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    teori: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "videos",
    timestamps: true, // created_at dan updated_at otomatis
    createdAt: "created_at",
    updatedAt: "updated_at",
    freezeTableName: true,
  }
);

export default Video;
