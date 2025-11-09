import { Course, Category, User } from "../models/index.js";
import { Op } from "sequelize";

export const getCourses = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = "" } = req.query;
    const offset = (page - 1) * limit;

    const { rows, count } = await Course.findAndCountAll({
      where: {
        name: {
          [Op.like]: `%${search}%`,
        },
      },
      include: [
        {
          model: Category,
          attributes: ["name"],
        },
        {
          model: User,
          attributes: ["name", "email"],
        },
      ],
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [["created_at", "DESC"]], // disesuaikan dengan nama kolom di DB
    });

    res.status(200).json({
      success: true,
      current_page: parseInt(page),
      total_pages: Math.ceil(count / limit),
      total_data: count,
      data: rows,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal memuat data courses",
      error: error.message,
    });
  }
};

export const getCourseBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    const course = await Course.findOne({
      where: { slug },
      include: [
        {
          model: Category,
          attributes: ["name"],
        },
        {
          model: User,
          attributes: ["name", "email"],
        },
      ],
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course tidak ditemukan",
      });
    }

    res.status(200).json({
      success: true,
      data: course,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Gagal memuat data course",
      error: error.message,
    });
  }
};
