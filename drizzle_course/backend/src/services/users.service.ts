// services/user.service.ts
import { BadRequestError, ConflictError, NotFoundError } from "../errors/http.errors"
import { UserQuery } from "../repo/users.queries"
import { CreateUserProps, UpdateUserProps } from "../types/users.types"

// service/function to create a new user
export async function createUserService({ name, email }: CreateUserProps) {
  // 1. Check if user exists
  const [existingUser] = await UserQuery.findByEmail(email)
  if (existingUser) throw new ConflictError("A user exists with this email")

  // 2. Insert and get the new ID
  const result = await UserQuery.create({ name, email })
  const insertId = result[0].insertId

  if (!insertId) throw new Error("Failed to create user")

  // 3. Fetch the created user by ID - 2nd query needed for MySQL
  const [user] = await UserQuery.findById(insertId)
  return user
}

// service/function to get/find many/all users
export async function getAllUsersService() {
  const users = await UserQuery.findMany();
  return {
    data: users,
    length: users.length,
    message: users?.length > 0 ? "Users fetched successfully" : "No user created. Create one"
  };
}

// service/function to get/find one user by id
export async function getUserByIdService(id: number) {
  const [user] = await UserQuery.findById(id);
  
  if(!user) throw new NotFoundError("User not found");

  return {
    data: user,
    message: "User found"
  };

}

// service/function to update user info
export async function updateUserProfileService(id: number, body: UpdateUserProps) {
  const [existingUser] = await UserQuery.findById(id);
  if (!existingUser) throw new NotFoundError("No user found to update profile")

  if (!Object.keys(body).length) throw new BadRequestError("No fields provided to update");
  
  await UserQuery.update(id, body);

  const [updatedUser] = await UserQuery.findById(id)

  return {
    data: updatedUser,
    message: "User updated successfully",
  };

}

// service/function to soft delete user
export async function softDeleteUserService(id: number) {
  // check if the users is not already soft-deleted
  const [existingUser] = await UserQuery.findById(id);
  if(!existingUser) throw new NotFoundError("User might have been 'soft-deleted' already");

  // soft-delete the user
  await UserQuery.softDelete(id);

  const [softDeletedUser] = await UserQuery.findSoftDeletedUserById(id)
  return {
    data: softDeletedUser,
  }
}

// service/function to hard delete user
export async function hardDeleteUserService(id: number) {
   // check if the users is not already soft-deleted
  const [existingUser] = await UserQuery.findAnyUserById(id);
  if(!existingUser) throw new NotFoundError("User might have been 'hard-deleted' already");

  // soft-delete the user
  await UserQuery.hardDelete(id);
  return
}

