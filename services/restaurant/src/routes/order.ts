import express from "express";
import { isAuth, isSeller } from "../middlewares/isAuth.js";

import {
  assignRiderToOrder,
  createOrder,
  fetchOrderForPayment,
  fetchRestaurantOrders,
  fetchSingleOrder,
  getCurrentOrderForRider,
  getMyOrders,
  updateOrderStatus,
  updateOrderStatusRider,
  markOrderPaid,
} from "../controllers/order.js";

const router = express.Router();

// Customer
router.post("/new", isAuth, createOrder);
router.get("/payment/:id", fetchOrderForPayment);
router.put("/payment/success", markOrderPaid);
router.get("/my", isAuth, getMyOrders);

// Restaurant
router.get("/restaurant/:restaurantId", isAuth, isSeller, fetchRestaurantOrders);
router.put("/:orderId", isAuth, isSeller, updateOrderStatus);

// Customer Order
router.get("/:id", isAuth, fetchSingleOrder);

// Rider
router.put("/assign/rider", assignRiderToOrder);
router.get("/current/rider", getCurrentOrderForRider);
router.put("/update/status/rider", updateOrderStatusRider);

export default router;