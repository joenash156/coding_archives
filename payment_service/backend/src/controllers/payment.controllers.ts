import { Request, Response } from "express"
import { ZodError } from "zod";
import { paymentSchema } from "../validators/payment.validator";
import { generateReferenceId } from "../utils/generateReference";
import { Transaction } from "../models/transaction.model";
import { initializeTransaction, verifyTransaction } from "../services/paystack.service";

// controller to initialize payment
export const initializePayment = async (req: Request, res: Response): Promise<void> => {
  try {
    // validate response body
    const validatedPaymentData = paymentSchema.parse(req.body);
    const { email, amount } = validatedPaymentData;

    // generate reference id
    const referenceId = generateReferenceId();

    // convert amount to pesewas
    const amountInPesewas = amount * 100;

    // create transaction
    const transaction = await Transaction.create({
      email,
      amount: amountInPesewas,
      reference: referenceId,
    });
    
    // call paystack initialize API
    const authorizationUrl = await initializeTransaction({
      email,
      amount: amountInPesewas,
      reference: referenceId,
    });

    // send email (will be implemented later)

    // return success message
    res.status(201).json({
      success: true,
      message: "Payment initialized successfully",
      data: {
        authorization_url: authorizationUrl,
        transaction: {
          status: transaction.status,
          reference: transaction.reference,
          amount: transaction.amount
        }
      }
    });
    return;

  } catch(err: unknown) {
      if (err instanceof ZodError) {
        res.status(400).json({
          success: false,
          error: "Invalid request data",
          issues: err.issues,
        });
        return;
      }

      console.error("Failed to initialize payment: ", err);
      res.status(500).json({
        success: false,
        error: "Internal server error while initializing payment"
      });
      return;
    }
}

// controller to verify payment
export const verifyPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    // get reference from request param
    const reference = req.params.reference as string;

    // verify payment by calling verify transaction service
    const updatedTransaction = await verifyTransaction({ reference });

    // return updated transaction
    res.status(200).json({
      success: true,
      message: "Payment verified successfully",
      data: {
        updated_transaction: {
          status: updatedTransaction?.status,
          reference: updatedTransaction?.reference,
          amount: updatedTransaction?.amount,
        }
      }
    });
    return;

  } catch (err: unknown) {
      if (err instanceof Error && err.message === "No transaction found with this reference") {
        res.status(404).json({
          success: false, error: err.message
        });
        return;
      }

      if (err instanceof Error && err.message.includes("mismatch")) {
        res.status(400).json({ 
          success: false, error: err.message 
        });
        return;
      }

      console.error("Failed to verify payment: ", err);
      res.status(500).json({ 
        success: false, error: "Internal server error while verifying payment" 
      });
      return;
    }
}

// controller for paystack webhook
export const paystackWebhook = async (req: Request, res: Response): Promise<void> => {
  
}