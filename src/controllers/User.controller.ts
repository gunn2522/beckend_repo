import { NextFunction, Request, Response } from "express";
import catchAsync from "../utils/catchAsync";
import { userRegisterValidation } from "../utils/validation";
import UserService from "../services/User.service";

class UserController {
  registerEmailUser = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const result = userRegisterValidation.parse(req.body);
      await UserService.registerEmailUser(result, res);
    }
  );

  getReferrals = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const userId = (req as any).user?._id;

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      await UserService.getReferrals(userId, res);
    }
  );

  loginEmailUser = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { email, password } = req.body;
      await UserService.loginEmailUser(email, password, res);
    }
  );

  nonceWalletUser = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const { address } = req.params; // ✅ not req.query
      await UserService.nonceWalletUser(address as string, res);
    }
  );

  loginWalletUser = catchAsync(
    async (req: any, res: Response, next: NextFunction) => {
      await UserService.connectWalletToTelegramUser(
        req.user,
        req.body.address,
        res
      );
    }
  );

  getAllUsers = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      await UserService.getAllUsers(res);
    }
  );

  getUserById = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const userId = req.params.id;
      await UserService.getUserById(userId, res);
    }
  );

  updateUsername = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const userId = req.params.id;
      const { username } = req.body;
      await UserService.updateUsername(userId, username, res);
    }
  );

  getProfile = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      console.log("asdashgj");
      const userId = (req as any).user?._id; // depends on auth middleware
      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }
      await UserService.getProfile(userId, res);
    }
  );

  getLeaderboard = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      await UserService.getLeaderboard(res);
    }
  );

  logoutUser = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      await UserService.logoutUser(res);
    }
  );

  telegramLoginOrRegister = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const {
        telegramId,
        telegramFirstName,
        telegramLastName,
        telegramUsername,
        telegramPhotoUrl,
      } = req.body;

      if (!telegramId) {
        return res.status(400).json({ message: "telegramId is required" });
      }

      await UserService.loginOrRegisterTelegramUser(
        {
          telegramId,
          telegramFirstName,
          telegramLastName,
          telegramUsername,
          telegramPhotoUrl,
        },
        res
      );
    }
  );

  // My Code
  applyReferralCode = catchAsync(
    async (req: Request, res: Response, next: NextFunction) => {
      const userId = (req as any).user?._id; // current logged-in user

      if (!userId) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      const referrerId = req.params.referralUserId;

      if (!referrerId) {
        return res.status(400).json({ message: "Referral ID missing in URL" });
      }

      // Call the service method, which returns a result object or throws error
      const result = await UserService.applyReferralCode(userId, referrerId);

      // Send success response
      res.status(200).json(result);
    }
  );
}

export default new UserController();
