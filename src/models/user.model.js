import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const User = sequelize.define(
  "User",
  {
    name: DataTypes.STRING,
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: true,
    },
    password: DataTypes.STRING,
    username: DataTypes.STRING,
    avatar: DataTypes.STRING,
    github: DataTypes.STRING,
    instagram: DataTypes.STRING,
    about: DataTypes.TEXT,
    email_verified_at: {
      type: DataTypes.DATE,
      allowNull: true,
    },
    remember_token: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    tableName: "users",
    timestamps: true, // Sequelize akan pakai createdAt dan updatedAt
    createdAt: "created_at",
    updatedAt: "updated_at",
    freezeTableName: true,
  }
);

export default User;
