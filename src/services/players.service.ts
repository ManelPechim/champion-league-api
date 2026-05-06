import { PlayerModel } from "../models/player-model";
import { StatisticsPlayer } from "../models/statistics-layers";
import { patchPlayerRepository, playerDeleteRepository, playerInsertRepository, playersGetRepository } from "../repositories/players.repository";
import { BadRequest, Created, NotFound, OK, HttpResponse, NoContent } from "../utils/http-helper";

export const listPlayerService = async (id?: number): Promise<HttpResponse> => {
  if (id) {
    const data = await playersGetRepository(id);
    if (!data) return NotFound({ message: "Algo deu errado no GET dos players"});
    return OK(data);
  }

  const data = await playersGetRepository();
  if (!data) return NotFound({ message: "Algo deu errado"});

  return OK({ players: data });
};

export const createPlayerService = async (playerBody: PlayerModel): Promise<HttpResponse> => {
  const { id, name, club, nationality, position, statistics } = playerBody;

  if (!id || !name || !club || !nationality || !position || !statistics) return BadRequest();
  const data = await playerInsertRepository(playerBody);

  return Created({ message: "created", data });
};

export const deletePlayerService = async (id: number): Promise<HttpResponse> => {
  const data = await playerDeleteRepository(id);

  if (!data) return NotFound();

  return OK({ message: "deleted" });
};

export const patchPlayerService = async (id: number, statistics: StatisticsPlayer): Promise<HttpResponse> => {
  // const { Overall, Pace, Shooting, Passing, Dribbling, Defending, Physical } = statistics;

  // if(!Overall || !Pace || !Shooting || !Passing || !Dribbling || !Defending || !Physical ) return BadRequest({ message: "Campos faltando ou ID inválido" });
  const data = await patchPlayerRepository(id, statistics);

    if(Object.keys(data).length === 0) return BadRequest({ message: "Campos faltando ou ID inválido" });

  return OK(data);
}