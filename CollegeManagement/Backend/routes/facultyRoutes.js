import { Router } from "express";
import {
  createFaculty,
  deleteFaculty,
  getFaculty,
  listFaculty,
  updateFaculty,
} from "../controllers/facultyController.js";
import { protect } from "../middleware/authMiddleware.js";
const router = Router();
router.use(protect);
router.route("/").get(listFaculty).post(createFaculty);
router.route("/:id").get(getFaculty).put(updateFaculty).delete(deleteFaculty);
export default router;
