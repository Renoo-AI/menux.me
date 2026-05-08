"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.liftKick = exports.kickDevice = exports.cancelOrder = exports.completeOrder = exports.acceptOrder = exports.createOrder = void 0;
const functions = require("firebase-functions");
const admin = require("firebase-admin");
admin.initializeApp();
exports.createOrder = functions.https.onCall(async (data, context) => {
    return { success: true };
});
exports.acceptOrder = functions.https.onCall(async (data, context) => {
    return { success: true };
});
exports.completeOrder = functions.https.onCall(async (data, context) => {
    return { success: true };
});
exports.cancelOrder = functions.https.onCall(async (data, context) => {
    return { success: true };
});
exports.kickDevice = functions.https.onCall(async (data, context) => {
    return { success: true };
});
exports.liftKick = functions.https.onCall(async (data, context) => {
    return { success: true };
});
//# sourceMappingURL=index.js.map