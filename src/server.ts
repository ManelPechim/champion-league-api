import * as http from 'http'
import app from "./app";

const server = http.createServer(app);
const PORT = process.env.PORT;

server.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`)
})