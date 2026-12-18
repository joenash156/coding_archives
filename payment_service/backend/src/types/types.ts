import { Document } from "mongoose";

export type InitializeTransactionProps = {
  email: string;
  amount: number;
  reference: string;
}

export type VerifyTransactionProps = {
  reference: string;
}

export interface ITransaction extends Document {
  email: string;
  amount: number;
  reference: string;
  status: "pending" | "success" | "failed";
  paymentProvider: string;
  createdAt?: Date;
  updatedAt?: Date;
}