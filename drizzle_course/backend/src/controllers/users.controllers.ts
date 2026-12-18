import { Request, Response } from "express";
import { createUserService, getAllUsersService, getUserByIdService, hardDeleteUserService, softDeleteUserService, updateUserProfileService } from "../services/users.service";
import { createUserValidator, updateUserValidator } from "../validators/users.validator";
import { ZodError } from "zod";
import { HttpError } from "../errors/http.errors";

// controller to create/insert/signup new user
export const createUser = async (req: Request, res: Response): Promise<void> => {
  try {
    // validate req body
    const validatedUserBody = createUserValidator.parse(req.body);
    const user = await createUserService(validatedUserBody);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user
    })

  } catch(err: unknown) {
      // check if the error comes from zod
      if (err instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: "Invalid request data",
          issues: err.issues,
        });
        return;
      } 

      if (err instanceof HttpError) {
        res.status(err.statusCode).json({
          success: false,
          error: err.message
        });
        return;
      }

      console.error("Failed to create user: ", err);
      res.status(500).json({
        success: false,
        error: "Failed to create user. Internal server error!"
      });
      return
  }
}

// controller to get all users
export const getAllUsers = async (_req: Request, res: Response): Promise<void> => {
  try {
    // get all user
    const results = await getAllUsersService();

    res.status(200).json({
      success: true,
      message: results.message,
      counts: results.length,
      users: results.data
    });
    return

  } catch(err: unknown) {
      if (err instanceof HttpError) {
          res.status(err.statusCode).json({
            success: false,
            error: err.message
          });
          return;
      }

      console.error("Failed to get users: ", err);
      res.status(500).json({
        success: false,
        error: "Failed to get users. Internal server error!"
      });
      return
  }
}

// controller to get a user by id
export const getUserById = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const result = await getUserByIdService(id);

    res.status(200).json({
      success: true,
      message: result.message,
      user: result.data
    });
    return;

  } catch(err: unknown) {

      if (err instanceof HttpError) {
          res.status(err.statusCode).json({
            success: false,
            error: err.message
          });
          return;
        }

        console.error("Failed to get user: ", err);
        res.status(500).json({
          success: false,
          error: "Failed to get user. Internal server error!"
        });
        return
  }
}

// controller to update a user profile
export const updateUserProfile = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);

    // validate req body
    const validatedUserBody = updateUserValidator.parse(req.body);

    const result = await updateUserProfileService(id, validatedUserBody);

    res.status(200).json({
      success: true,
      message: result.message,
      user: result.data
    });
    return;

  } catch(err: unknown) {

       // check if the error comes from zod
      if (err instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: "Invalid request data",
          issues: err.issues,
        });
        return;
      } 


      if (err instanceof HttpError) {
          res.status(err.statusCode).json({
            success: false,
            error: err.message
          });
          return;
        }

        console.error("Failed to update user: ", err);
        res.status(500).json({
          success: false,
          error: "Failed to update user. Internal server error!"
        });
        return
  }
}

export const softDeleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);

    const result = await softDeleteUserService(id);

    res.status(200).json({
      success: true,
      message: "User soft-deleted successfully",
      deletedUser: result.data
    });
    return;

  } catch(err: unknown) {
      if (err instanceof HttpError) {
          res.status(err.statusCode).json({
            success: false,
            error: err.message
          });
          return;
        }

        console.error("Failed to soft-delete user: ", err);
        res.status(500).json({
          success: false,
          error: "Failed to soft-delete user. Internal server error!"
        });
        return
 
  }
}

// controller to hard-delete a user
export const hardDeleteUser = async (req: Request, res: Response): Promise<void> => {
  try {
    const id = Number(req.params.id);

    await hardDeleteUserService(id);

    res.status(200).json({
      success: true,
      message: "User hard-deleted successfully",
    });
    return;

  } catch(err: unknown) {
      if (err instanceof HttpError) {
          res.status(err.statusCode).json({
            success: false,
            error: err.message
          });
          return;
        }

        console.error("Failed to hard-delete user: ", err);
        res.status(500).json({
          success: false,
          error: "Failed to hard-delete user. Internal server error!"
        });
        return
 
  }
}