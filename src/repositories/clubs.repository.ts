import fs from 'fs';
import path from 'path';
import { ClubsModel } from '../models/clubs-model';

const pathData = path.join(__dirname, "../data/clubs.json")
const rawData = fs.readFileSync(pathData, 'utf-8');

export const clubsGetRepository = async (): Promise<ClubsModel[]> => {
  const data: ClubsModel[] = JSON.parse(rawData)

  return data;
};