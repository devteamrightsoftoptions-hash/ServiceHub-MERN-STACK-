import Razorpay from "razorpay";
import dotenv from "dotenv";

dotenv.config();

console.log("Loading Razorpay config...");
console.log("Key ID present:", !!process.env.RAZORPAY_KEY_ID);

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_placeholder",
  key_secret: process.env.RAZORPAY_KEY_SECRET || "placeholder_secret",
});

export default razorpay;
