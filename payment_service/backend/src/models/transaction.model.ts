import mongoose from "mongoose";
import { ITransaction } from "../types/types";

// define the transaction schema/model
const transactionSchema = new mongoose.Schema<ITransaction>(
  {
    email: {
      type: String,
      required: true
    },

    amount: {
      type: Number,
      required: true,
    },

    reference: {
      type: String,
      required: true,
      unique: true,
    },

    status: {
      type: String,
      enum: ["pending", "success", "failed"],
      default: "pending"
    },

    paymentProvider: {
      type: String,
      default: "paystack"
    },
  },

  {
    timestamps: true
  }
);

export const Transaction = mongoose.model("Transaction", transactionSchema);