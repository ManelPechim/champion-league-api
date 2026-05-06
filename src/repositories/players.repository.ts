import Database from "../data/database";
import { PlayerModel } from "../models/player-model";
import { StatisticsPlayer } from "../models/statistics-layers";

export const playersGetRepository = async (id?: number): Promise<PlayerModel | PlayerModel[] | undefined> => {
  if (id) return Database.find((player) => player?.id === id);

  return Database;
}

export const playerInsertRepository = async (player: PlayerModel): Promise<PlayerModel | undefined> => {
  Database.push(player);

  return Database.find((p) => p === player)
};

export const playerDeleteRepository = async (id: number): Promise<boolean> => {
  const index = Database.findIndex((player) => player.id === id);

  if(index !== -1) {
    Database.splice(index, 1);
    return true;
  }

  return false;
};

export const patchPlayerRepository = async (id: number, statistics: StatisticsPlayer): Promise<PlayerModel> => {
  // find player
  const playerIndex = Database.findIndex((player) => player.id === id);

  if(playerIndex !== -1) {
    Database[playerIndex].statistics = statistics;
  }

  return Database[playerIndex];
};


