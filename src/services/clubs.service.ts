import { clubsGetRepository } from "../repositories/clubs.repository";
import { NotFound, OK } from "../utils/http-helper";

export const listClubsService = async () => {
  const data = await clubsGetRepository();
  if(!data) return NotFound({ message: "Algo deu errado no GET dos clubs"});

  return OK(data);
};