import Student from "../models/Student.js";
import { escapeRegex, pagination } from "../utils.js";

export async function listStudents(req, res, next) {
  try {
    const {
      q = "",
      department = "",
      year = "",
      sortBy = "createdAt",
      order = "desc",
    } = req.query;
    const { page, limit, skip } = pagination(req.query);
    const filter = {};
    if (q) {
      const rx = new RegExp(escapeRegex(q), "i");
      filter.$or = [
        { name: rx },
        { email: rx },
        { studentId: rx },
        { department: rx },
      ];
    }
    if (department) filter.department = department;
    if (year) filter.year = Number(year);
    const allowed = ["name", "studentId", "department", "year", "createdAt"];
    const sort = {
      [allowed.includes(sortBy) ? sortBy : "createdAt"]:
        order === "asc" ? 1 : -1,
    };
    const [items, total] = await Promise.all([
      Student.find(filter).sort(sort).skip(skip).limit(limit),
      Student.countDocuments(filter),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit), limit });
  } catch (error) {
    next(error);
  }
}

export async function getStudent(req, res, next) {
  try {
    const item = await Student.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Student not found." });
    res.json(item);
  } catch (error) {
    next(error);
  }
}

export async function createStudent(req, res, next) {
  try {
    const item = await Student.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}

export async function updateStudent(req, res, next) {
  try {
    const item = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item) return res.status(404).json({ message: "Student not found." });
    res.json(item);
  } catch (error) {
    next(error);
  }
}

export async function deleteStudent(req, res, next) {
  try {
    const item = await Student.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Student not found." });
    res.json({ message: "Student deleted successfully." });
  } catch (error) {
    next(error);
  }
}
