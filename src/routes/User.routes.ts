import express, { Router } from "express";
import jwtUtils from "../utils/jwtUtils";
import catchAsync from "../utils/catchAsync";
import UserController from "../controllers/User.controller";
import { User } from "../models/User.models";   
// import saveReferralData from "../controllers/Referral.controller";


export const UserRoute = Router();

// 🚀 Public auth routes
UserRoute.post("/auth/register", UserController.registerEmailUser);
UserRoute.post("/auth/login-email", UserController.loginEmailUser);
UserRoute.get("/auth/nonce/:address", UserController.nonceWalletUser); // ← fix this!
UserRoute.get("/leaderboard", UserController.getLeaderboard);
UserRoute.post("/auth/login-telegram", UserController.loginOrRegisterTelegramUser);

// Referral route
UserRoute.post("/referral/:referralUserId", UserController.applyReferralCode);

// 🚀 Protect following routes with JWT middleware
UserRoute.use(catchAsync(jwtUtils.jwtMiddleware));
UserRoute.post("/referrals/save", jwtUtils.jwtMiddleware.bind(jwtUtils) );
export default UserRoute;

// 🚀 Example protected routes:
UserRoute.post("/connect-wallet", UserController.loginWalletUser);

// IMPORTANT: /profile route BEFORE /:id route to avoid conflict
UserRoute.get("/profile", UserController.getProfile);
UserRoute.get("/referrals", UserController.getReferrals);
UserRoute.get("/:id", UserController.getUserById);
UserRoute.put("/:id", UserController.updateUsername);
UserRoute.post("/logout", UserController.logoutUser);
