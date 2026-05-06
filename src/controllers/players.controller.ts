import { Request, Response } from "express";
import * as PlayerService from "../services/players.service";
import { HttpResponse } from "../utils/http-helper";
import { StatisticsPlayer } from "../models/statistics-layers";

export const getPlayers = async (req: Request, res: Response) => {
  const response: HttpResponse = await PlayerService.listPlayerService();

  return res.status(response.statusCode).json(response.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const response: HttpResponse = await PlayerService.listPlayerService(id);

  return res.status(response.statusCode).json(response.body);
};

export const postPlayer = async (req: Request, res: Response) => {
  const response: HttpResponse = await PlayerService.createPlayerService(req.body);

  return res.status(response.statusCode).json(response.body);
};

export const deletePlayer = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const response: HttpResponse = await PlayerService.deletePlayerService(id);

  return res.status(response.statusCode).json(response.body);
}

export const patchPlayer = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const statistics: StatisticsPlayer = req.body;
  const response: HttpResponse = await PlayerService.patchPlayerService(id, statistics);

  return res.status(response.statusCode).json(response.body);
};