import { Response } from "express";
import ResponseHandler from "../utils/apiResponse";
import { z } from "zod";
import { userRegisterValidation } from "../utils/validation";
import bcrypt from "bcrypt";
import { User } from "../models/User.models";
import JWTUtils from "../utils/jwtUtils";
import { ethers } from "ethers";
import mongoose from "mongoose";

class UserService {
  async registerEmailUser(
    userData: z.infer<typeof userRegisterValidation>,
    res: Response
  ) {
    try {
      const existing = await User.findOne({
        email: userData.email.toLowerCase(),
      });

      if (existing) {
        return ResponseHandler.badRequest(res, "Email already registered");
      }

      const passwordHash = await bcrypt.hash(userData.password, 10);

      const user = await User.create({
        email: userData.email.toLowerCase(),
        passwordHash,
        username: userData.username,
        loginMethod: "email",
      });

      return ResponseHandler.success(
        res,
        "User registered successfully",
        user,
        201
      );
    } catch (error: any) {
      return ResponseHandler.internalError(
        res,
        "Failed to register user",
        error
      );
    }
  }

  async getReferrals(userId: string, res: Response) {
    try {
      const user = await User.findById(userId).populate("referredUsers");

      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }

      const referredUsersArray = Array.isArray(user.referredUsers) ? user.referredUsers : [];
      const referrals = referredUsersArray.map((refUser: any) => ({
        telegram: {
          first_name: refUser.telegramFirstName,
          username: refUser.telegramUsername,
          photo_url: refUser.telegramPhotoUrl,
        },
        _id: refUser._id,
      }));

      return ResponseHandler.success(res, "Fetched referred users", referrals);
    } catch (error: any) {
      return ResponseHandler.internalError(
        res,
        "Failed to fetch referrals",
        error
      );
    }
  }

  async loginEmailUser(email: string, password: string, res: Response) {
    try {
      const user = await User.findOne({ email: email.toLowerCase() });

      if (!user || !user.passwordHash) {
        return ResponseHandler.badRequest(res, "Invalid credentials");
      }

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) {
        return ResponseHandler.badRequest(res, "Invalid credentials");
      }

      const token = JWTUtils.generateToken({ userId: user._id });

      res.cookie("hrmsots-token", token);

      return ResponseHandler.success(res, "Login successful", { user, token });
    } catch (error: any) {
      return ResponseHandler.internalError(res, "Login failed", error);
    }
  }

  async nonceWalletUser(walletAddress: string, res: Response) {
    try {
      const address = walletAddress.toLowerCase();

      let user = await User.findOne({ walletAddress: address });
      if (!user) {
        user = await User.create({
          walletAddress: address,
          loginMethod: "wallet",
        });
      }

      const nonce = `${Math.floor(Math.random() * 1000000)}`;
      user.nonce = nonce;
      await user.save();

      return ResponseHandler.success(res, "Nonce generated", { nonce });
    } catch (error: any) {
      console.error("Nonce generation error:", error);
      return ResponseHandler.internalError(
        res,
        "Failed to generate nonce",
        error
      );
    }
  }

  async connectWalletToTelegramUser(
    loginData: any,
    address: string,
    res: Response
  ) {
    try {
      const telegramId = loginData.telegramId;

      if (!address || !telegramId) {
        return ResponseHandler.badRequest(
          res,
          "Missing wallet address or telegramId"
        );
      }

      const walletAddress = address.toLowerCase();

      const existingUserWithWallet = await User.findOne({
        walletAddress: walletAddress,
        telegramId: { $ne: telegramId },
      });

      if (existingUserWithWallet) {
        return ResponseHandler.badRequest(
          res,
          "This wallet is already connected to another user"
        );
      }

      const user = await User.findOne({ telegramId });
      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }

      if (!user.walletConnected) {
        user.token = ((user.token as any)?.value ?? (typeof user.token === "number" ? user.token : 0)) + 100;
      }

      user.walletAddress = walletAddress;
      user.walletConnected = true;

      await user.save();

      const token = JWTUtils.generateToken({ id: user._id });
      res.cookie("invincible-token", token);

      return ResponseHandler.success(res, "Wallet connected successfully", {
        user,
      });
    } catch (error: any) {
      console.error("Wallet connect error:", error);
      return ResponseHandler.internalError(
        res,
        "Failed to connect wallet",
        error
      );
    }
  }

  async getAllUsers(res: Response) {
    try {
      const users = await User.find();
      return ResponseHandler.success(res, "Fetched all users", users);
    } catch (error: any) {
      return ResponseHandler.internalError(res, "Failed to fetch users", error);
    }
  }

  async getUserById(userId: string, res: Response) {
    try {
      const user = await User.findById(userId);

      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }

      return ResponseHandler.success(res, "Fetched user", user);
    } catch (error: any) {
      return ResponseHandler.internalError(res, "Failed to fetch user", error);
    }
  }

  async updateUsername(userId: string, username: string, res: Response) {
    try {
      const updated = await User.findByIdAndUpdate(
        userId,
        { username },
        { new: true }
      );

      if (!updated) {
        return ResponseHandler.notFound(res, "User not found");
      }

      return ResponseHandler.success(res, "Username updated", updated);
    } catch (error: any) {
      return ResponseHandler.internalError(
        res,
        "Failed to update username",
        error
      );
    }
  }

  async getProfile(userId: string, res: Response) {
    try {
      console.log("userId", userId);
      const user = await User.findById(userId);

      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }

      return ResponseHandler.success(res, "Fetched user profile", user);
    } catch (error: any) {
      return ResponseHandler.internalError(
        res,
        "Failed to fetch profile",
        error
      );
    }
  }

  async getLeaderboard(res: Response) {
    try {
      const users = await User.find(
        { token: { $gt: 0 } }
      )
        .sort({ token: -1 })
        .lean();

      const leaderboard = users.map((user, index) => ({
        position: index + 1,
        ...user,
      }));

      return ResponseHandler.success(res, "Fetched leaderboard", leaderboard);
    } catch (error: any) {
      return ResponseHandler.internalError(
        res,
        "Failed to fetch leaderboard",
        error
      );
    }
  }

  async logoutUser(res: Response) {
    try {
      res.clearCookie("invincible-token", {
        path: "/",
        httpOnly: false,
        secure: false,
      });

      return ResponseHandler.success(res, "Logout successful");
    } catch (error: any) {
      return ResponseHandler.internalError(res, "Logout failed", error);
    }
  }




  async loginOrRegisterTelegramUser(
    telegramData: {
      telegramId: number;
      telegramFirstName?: string;
      telegramLastName?: string;
      telegramUsername?: string;
      telegramPhotoUrl?: string;
    },
    res: Response,
    referralId?: string
  ) {
    try {
      if (!telegramData.telegramId) {
        return ResponseHandler.badRequest(res, "telegramId is required");
      }

      let user = await User.findOne({ telegramId: telegramData.telegramId });

      if (!user) {
        user = await User.create({
          telegramId: telegramData.telegramId,
          telegramFirstName: telegramData.telegramFirstName,
          telegramLastName: telegramData.telegramLastName,
          telegramUsername: telegramData.telegramUsername,
          telegramPhotoUrl: telegramData.telegramPhotoUrl,
        });
      }

      if (referralId) {
        console.log("Referral ID provided:", referralId);
        try {
          if (!user.referralUsed && user._id.toString() !== referralId) {
            await this.applyReferralCode(user._id.toString(), referralId);
            // Refresh user after referral applied
            user = await User.findById(user._id);
          }
        } catch (referralError) {
          console.warn("Referral application failed:", referralError);
          // Do not fail login flow if referral fails
        }
      }

      const token = JWTUtils.generateToken({ id: user._id });
      res.cookie("invincible-token", token);

      return ResponseHandler.success(res, "Telegram login successful", {
        user,
        token,
      });
    } catch (error: any) {
      return ResponseHandler.internalError(res, "Telegram login failed", error);
    }
  }

  async applyReferralCode(userId: string, referralUserId: string) {
    console.log(`Applying referral: userId=${userId}, referralUserId=${referralUserId}`);

    if (userId === referralUserId) {
      throw new Error("You cannot refer yourself");
    }

    const user = await User.findById(userId);
    const referrer = await User.findById(referralUserId);

    if (!user || !referrer) {
      throw new Error("User or referrer not found");
    }

    if (user.referralUsed) {
      throw new Error("Referral code already used");
    }

    user.referralUsed = true;
    user.referredBy = new mongoose.Types.ObjectId(referrer._id.toString());
    user.token = (user.token || 0) + 20;

    referrer.referredUsers.push(new mongoose.Types.ObjectId(user._id.toString()));
    referrer.referralCount = (referrer.referralCount || 0) + 1;
    referrer.token = (referrer.token || 0) + 20;

    await user.save();
    await referrer.save();

    console.log("Referral applied successfully");

    return {
      userTokens: user.token,
      referrerTokens: referrer.token,
    };
  }
}

export default new UserService();
