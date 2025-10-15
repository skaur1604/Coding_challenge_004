import { Request, Response, NextFunction } from "express";
import { auth } from "../../../config/firebaseConfig";
import { HTTP_STATUS } from "../../../constants/httpConstants";

export const setCustomClaims = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { uid, claims } = req.body || {};
    if (!uid || !claims || typeof claims !== "object") {
      res.status(HTTP_STATUS.BAD_REQUEST).json({
        error: "Invalid body. Expect { uid: string, claims: object }",
      });
      return;
    }
    await auth.setCustomUserClaims(uid, claims);
    res.status(HTTP_STATUS.OK).json({
      success: true,
      message: `Custom claims set for user: ${uid}`,
      claims,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserDetails = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { uid } = req.params;
    const user = await auth.getUser(uid);
    res.status(HTTP_STATUS.OK).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};
