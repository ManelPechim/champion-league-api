import { Router } from 'express';
import { deletePlayer, getPlayerById, getPlayers, postPlayer, patchPlayer } from './controllers/players.controller';
import { getClubs } from './controllers/clubs.controller';

const playerRoute = Router();
const clubRoute = Router();

// player endpoints
playerRoute.get('/api/players', getPlayers);
playerRoute.get('/api/players/:id', getPlayerById);
playerRoute.post('/api/players', postPlayer);
playerRoute.delete('/api/players/:id', deletePlayer);
playerRoute.patch('/api/players/:id', patchPlayer);

// club endpoints
clubRoute.get('/api/clubs', getClubs);

export { playerRoute, clubRoute };