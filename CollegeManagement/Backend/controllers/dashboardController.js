import Student from "../models/Student.js";
import Faculty from "../models/Faculty.js";

export async function stats(req, res, next) {
  try {
    const [students, faculty, departments, recentStudents] = await Promise.all([
      Student.countDocuments(),
      Faculty.countDocuments(),
      Student.distinct("department"),
      Student.find()
        .sort({ createdAt: -1 })
        .limit(5)
        .select("studentId name department year createdAt"),
    ]);
    res.json({
      students,
      faculty,
      departments: departments.length,
      recentStudents,
    });
  } catch (error) {
    next(error);
  }
}

export async function departmentSummary(req, res, next) {
  try {
    const [studentCounts, facultyCounts] = await Promise.all([
      Student.aggregate([
        { $group: { _id: "$department", count: { $sum: 1 } } },
      ]),
      Faculty.aggregate([
        { $group: { _id: "$department", count: { $sum: 1 } } },
      ]),
    ]);
    const map = new Map();
    for (const row of studentCounts)
      map.set(row._id, {
        department: row._id,
        students: row.count,
        faculty: 0,
      });
    for (const row of facultyCounts) {
      const current = map.get(row._id) || {
        department: row._id,
        students: 0,
        faculty: 0,
      };
      current.faculty = row.count;
      map.set(row._id, current);
    }
    res.json(
      [...map.values()].sort((a, b) =>
        a.department.localeCompare(b.department),
      ),
    );
  } catch (error) {
    next(error);
  }
}
