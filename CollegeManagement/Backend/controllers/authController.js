import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import Admin from "../models/Admin.js";

const makeToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "1d" });

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) {
      return res
        .status(400)
        .json({ message: "Name, email and password are required." });
    }
    if (password.length < 6)
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters." });
    const normalizedEmail = email.toLowerCase().trim();
    if (await Admin.findOne({ email: normalizedEmail }))
      return res
        .status(409)
        .json({ message: "An admin with this email already exists." });
    const admin = await Admin.create({
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
    });
    res
      .status(201)
      .json({
        token: makeToken(admin._id),
        admin: { id: admin._id, name: admin.name, email: admin.email },
      });
  } catch (error) {
    next(error);
  }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const admin = await Admin.findOne({
      email: email?.toLowerCase().trim(),
    }).select("+password");
    if (!admin || !(await bcrypt.compare(password || "", admin.password))) {
      return res.status(401).json({ message: "Invalid email or password." });
    }
    res.json({
      token: makeToken(admin._id),
      admin: { id: admin._id, name: admin.name, email: admin.email },
    });
  } catch (error) {
    next(error);
  }
}

export async function profile(req, res) {
  res.json({
    admin: { id: req.admin._id, name: req.admin.name, email: req.admin.email },
  });
}
