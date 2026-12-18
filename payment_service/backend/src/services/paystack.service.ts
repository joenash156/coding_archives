import axios from "axios"
import { InitializeTransactionProps, ITransaction, VerifyTransactionProps } from "../types/types"
import { env } from "../configs/env";
import { Transaction } from "../models/transaction.model";


const callbackUrl = `${env.clientUrl}/payment/verify`

/**
 * service/function to call paystack initialize transaction API endpoint
 * @param email email of user making payment
 * @param amount amount paying
 * @param reference reference id of transaction
 * @param callbackUrl url to redirect user from payment provider after payment 
 * @returns Authorization/Payment URL
 */
export const initializeTransaction = async ({ email, amount, reference }: InitializeTransactionProps): Promise<string> => {

  const body = {
    email,
    amount,
    reference,
    callback_url: callbackUrl
  }
 
  const response = await axios.post(`${env.paystackBaseUrl}/transaction/initialize`, body, {
    headers: {
      Authorization: `Bearer ${env.paystackSecretKey}`,
      "Content-Type": "application/json"
    },
    validateStatus: () => true
  });

  if (!response.data || !response.data.status) {
    throw new Error(response.data?.message || "Paystack initialization failed");
  }

  return response.data.data.authorization_url
}

/**
 * service/function to call paystack api and check/verify payment
 * @param reference reference id of transaction from database
 * @returns updated transaction or nothing if status is already success
 */
export const verifyTransaction = async ({ reference }: VerifyTransactionProps): Promise<ITransaction | null> => {
  // check database to confirm the existence of transaction
  const transaction = await Transaction.findOne({
    reference
  });

  if(!transaction) {
    throw new Error("No transaction found with this reference")
  }

  // return if status is success
  if(transaction.status === "success") return transaction;

  // proceed to check status from paystack if database status is pending
  if(transaction.status === "pending") {
    // call on paystack api
    const response = await axios.get(`${env.paystackBaseUrl}/transaction/verify/${reference}`, {
      headers: {
        Authorization: `Bearer ${env.paystackSecretKey}`
      },
      validateStatus: () => true
    });

    // if failed throw and error
    if (!response.data || !response.data.status) {
      throw new Error(response.data?.message || "Paystack verification failed");
    }

    // validate response from paystack
    const paystackData = response.data.data;
    if((transaction.amount !== paystackData.amount) || (transaction.email !== paystackData.customer.email)) {
      throw new Error("Transactions mismatch detected")
    }

    // go ahead and update database with the status from paystack
    const updatedTransaction = await Transaction.findOneAndUpdate(
      { reference },
      { $set: { status: paystackData.status } },
      { new: true }
    );

    return updatedTransaction;

  }

  // if status is something else (failed), just return it
  return transaction;

}