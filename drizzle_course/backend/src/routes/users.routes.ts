import express, { Router } from "express";
import { createUser, getAllUsers, getUserById, hardDeleteUser, softDeleteUser, updateUserProfile } from "../controllers/users.controllers";



const router: Router = express.Router();

// router to register user
router.post("/signup", createUser);

// router to get all users
router.get("/get_all", getAllUsers);

// router to get user by id
router.get("/:id", getUserById);

// router to update user profile
router.patch("/:id/update_profile", updateUserProfile);

// router to soft-delete user
router.patch("/:id/soft_delete", softDeleteUser);

// router to hard-delete user
router.delete("/:id/hard_delete", hardDeleteUser)


export default router;