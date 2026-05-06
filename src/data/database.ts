import { PlayerModel } from "../models/player-model";

const Database: PlayerModel[] = [
  {
    id: 1,
    name: "Messi",
    club: "Paris Saint German",
    nationality: "Argentina",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65
    }
  },
  {
    id: 2,
    name: "Cristiano Ronaldo",
    club: "Juventus",
    nationality: "Portugal",
    position: "Forward",
    statistics: {
      Overall: 93,
      Pace: 85,
      Shooting: 94,
      Passing: 91,
      Dribbling: 95,
      Defending: 38,
      Physical: 65
    }
  },
]

export default Database;
// const Database = async (id?: number) => {

//   if (id) return DatabaseData.find((player) => player.id === id);

//   return DatabaseData;
// };

