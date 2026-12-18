export type CreateUserProps = {
  name: string;
  email: string;
}

export type UpdateUserProps = {
  name?: string | undefined;
  email?: string | undefined;
}