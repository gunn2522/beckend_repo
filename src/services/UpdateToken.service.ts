import { Response } from "express";
import { z } from "zod";
import ResponseHandler from "../utils/apiResponse";
import { LoginToken } from "../types/types";
import { updateTokenValidation } from "../utils/validation";
import { User } from "../models/User.models";
import { console } from "inspector";

class UpdateTokenService {
  async quiz(
    tokenData: LoginToken,
    updateTokenData: z.infer<typeof updateTokenValidation>,
    res: any
  ) {
    try {
      const userID = tokenData._id;
      const user = await User.findByIdAndUpdate(
        userID,
        { token: tokenData.token + updateTokenData.token },
        { new: true }
      );
      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }
      return ResponseHandler.success(
        res,
        "Token updated successfully",
        { token: user.token },
        200
      );
    } catch (error: any) {
      console.error("❌ Update Token Error:", error);
      return ResponseHandler.internalError(
        res,
        "Failed to update token",
        error
      );
    }
  }

  async spinWheel(userId: string, tokenEarned: number, res: Response) {
    try {
      console.log("token", tokenEarned);
      const user = await User.findById(userId);

      if (!user) {
        return ResponseHandler.notFound(res, "User not found");
      }

      const now = new Date();
      const lastSpin = user.lastSpinAt ? new Date(user.lastSpinAt) : null;

      // Check if 24 hours passed
      if (
        lastSpin &&
        now.getTime() - lastSpin.getTime() < 24 * 60 * 60 * 1000
      ) {
        const hoursLeft =
          24 -
          Math.floor((now.getTime() - lastSpin.getTime()) / (60 * 60 * 1000));
        return ResponseHandler.badRequest(
          res,
          `You can spin the wheel again in ${hoursLeft} hour(s)`
        );
      }

      // Update token and spin time
      user.token = (user.token || 0) + tokenEarned;

      user.lastSpinAt = now;

      await user.save();

      return ResponseHandler.success(res, "Spin successful", {
        tokenEarned,
        totalTokens: user.token,
        lastSpinAt: user.lastSpinAt,
      });
    } catch (error: any) {
      console.error("❌ Spin Wheel Error:", error);
      return ResponseHandler.internalError(res, "Spin failed", error);
    }
  }
}
export default new UpdateTokenService();
