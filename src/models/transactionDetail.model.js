import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";
import Transaction from "./transaction.model.js";
import Course from "./course.model.js";

const TransactionDetail = sequelize.define(
  "TransactionDetail",
  {
    id: {
      type: DataTypes.BIGINT.UNSIGNED,
      autoIncrement: true,
      primaryKey: true,
    },
    transaction_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: "transactions",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    course_id: {
      type: DataTypes.BIGINT.UNSIGNED,
      allowNull: false,
      references: {
        model: "courses",
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
  },
  {
    tableName: "transaction_details",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
    freezeTableName: true,
  }
);

// Relasi
TransactionDetail.belongsTo(Transaction, { foreignKey: "transaction_id" });
TransactionDetail.belongsTo(Course, { foreignKey: "course_id" });

export default TransactionDetail;
