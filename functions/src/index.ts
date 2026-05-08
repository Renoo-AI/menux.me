import * as functions from "firebase-functions";
import * as admin from "firebase-admin";

admin.initializeApp();

export const createOrder = functions.https.onCall(async (data, context) => {
  return { success: true };
});

export const acceptOrder = functions.https.onCall(async (data, context) => {
  return { success: true };
});

export const completeOrder = functions.https.onCall(async (data, context) => {
  return { success: true };
});

export const cancelOrder = functions.https.onCall(async (data, context) => {
  return { success: true };
});

export const kickDevice = functions.https.onCall(async (data, context) => {
  return { success: true };
});

export const liftKick = functions.https.onCall(async (data, context) => {
  return { success: true };
});
