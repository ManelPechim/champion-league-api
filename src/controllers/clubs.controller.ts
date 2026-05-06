import { Request, Response } from "express";
import { HttpResponse } from "../utils/http-helper";
import * as ClubsService from '../services/clubs.service'

export const getClubs = async (req: Request, res: Response) => {
  const response: HttpResponse = await ClubsService.listClubsService();

  return res.status(response.statusCode).json(response.body);
};