import express from "express";
import { create, deleteUser, fetchUser, UpdateUser } from "../../Controllers/UserController.js";

const router = express.Router();

router.get("/", fetchUser);
router.post("/", create);
router.put("/:id", UpdateUser);
router.delete("/:id", deleteUser);



export default router;
