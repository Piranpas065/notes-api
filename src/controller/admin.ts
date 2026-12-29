import type { Request, Response } from "express";
import * as adminService from "../service/admin.js";
import { sendSuccess } from "../utils/response.js";

export async function getUsers(req: Request, res: Response) {
  const users = await adminService.findAllUsers();
  sendSuccess(res, users, 200);
}
