import Faculty from "../models/Faculty.js";
import { escapeRegex, pagination } from "../utils.js";

export async function listFaculty(req, res, next) {
  try {
    const {
      q = "",
      department = "",
      sortBy = "createdAt",
      order = "desc",
      minExperience = "",
      maxExperience = "",
      minSalary = "",
      maxSalary = "",
    } = req.query;
    const { page, limit, skip } = pagination(req.query);
    const filter = {};
    if (q) {
      const rx = new RegExp(escapeRegex(q), "i");
      filter.$or = [
        { name: rx },
        { email: rx },
        { facultyId: rx },
        { department: rx },
        { designation: rx },
      ];
    }
    if (department) filter.department = department;
    if (minExperience !== "" || maxExperience !== "")
      filter.experience = {
        ...(minExperience !== "" ? { $gte: Number(minExperience) } : {}),
        ...(maxExperience !== "" ? { $lte: Number(maxExperience) } : {}),
      };
    if (minSalary !== "" || maxSalary !== "")
      filter.salary = {
        ...(minSalary !== "" ? { $gte: Number(minSalary) } : {}),
        ...(maxSalary !== "" ? { $lte: Number(maxSalary) } : {}),
      };
    const allowed = [
      "name",
      "facultyId",
      "department",
      "experience",
      "salary",
      "createdAt",
    ];
    const sort = {
      [allowed.includes(sortBy) ? sortBy : "createdAt"]:
        order === "asc" ? 1 : -1,
    };
    const [items, total] = await Promise.all([
      Faculty.find(filter).sort(sort).skip(skip).limit(limit),
      Faculty.countDocuments(filter),
    ]);
    res.json({ items, total, page, pages: Math.ceil(total / limit), limit });
  } catch (error) {
    next(error);
  }
}

export async function getFaculty(req, res, next) {
  try {
    const item = await Faculty.findById(req.params.id);
    if (!item)
      return res.status(404).json({ message: "Faculty member not found." });
    res.json(item);
  } catch (error) {
    next(error);
  }
}
export async function createFaculty(req, res, next) {
  try {
    const item = await Faculty.create(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}
export async function updateFaculty(req, res, next) {
  try {
    const item = await Faculty.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!item)
      return res.status(404).json({ message: "Faculty member not found." });
    res.json(item);
  } catch (error) {
    next(error);
  }
}
export async function deleteFaculty(req, res, next) {
  try {
    const item = await Faculty.findByIdAndDelete(req.params.id);
    if (!item)
      return res.status(404).json({ message: "Faculty member not found." });
    res.json({ message: "Faculty member deleted successfully." });
  } catch (error) {
    next(error);
  }
}
