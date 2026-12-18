import { and, asc, eq, isNotNull, isNull } from "drizzle-orm"
import { db } from "../db"
import { users } from "../db/schema"
import { CreateUserProps, UpdateUserProps } from "../types/users.types"


export const UserQuery = {
  // create user
  create: (data: CreateUserProps) => 
    db.insert(users).values(data),

  // find user by email
  findByEmail: (email: string) => 
    db.select()
      .from(users)
      .where(
        and(
          eq(users.email, email),
          isNull(users.deletedAt)
        )
      )
      .limit(1),

  // find user by id
  findById: (id: number) =>
    db.select({
      id: users.id,
      name: users.name,
      email: users.email
    })
      .from(users)
      .where(
        and(
          eq(users.id, id),
          isNull(users.deletedAt)
        )
      )
      .limit(1),

  // find soft deleted user by id
  findSoftDeletedUserById: (id: number) => 
    db.select({
      id: users.id,
      name: users.name,
      email: users.email
    })
      .from(users)
      .where(
        and(
          eq(users.id, id),
          isNotNull(users.deletedAt)
        )
      )
      .limit(1),

  // find deleted user by id
  findAnyUserById: (id: number) =>
    db.select({
      id: users.id,
      name: users.name,
      email: users.email
    })
      .from(users)
      .where(
        eq(users.id, id),
      )
      .limit(1),

  // get all users
  findMany: () =>
    db.select({
      id: users.id,
      name: users.name,
      email: users.email
    })
      .from(users)
      .where(isNull(users.deletedAt))
      .orderBy(asc(users.name)),
    
  // update user info
  update: (id: number, data: UpdateUserProps) =>
    db.update(users)
      .set(data)
      .where(
        and(
          eq(users.id, id),
          isNull(users.deletedAt)
        )
      ),

  // soft delete user
  softDelete: (id: number) =>
    db.update(users)
      .set({
        deletedAt: new Date()
      })
      .where(eq(users.id, id)),

  // hard delete user
  hardDelete: async (id: number) => 
    db.delete(users)
      .where(eq(users.id, id))

}