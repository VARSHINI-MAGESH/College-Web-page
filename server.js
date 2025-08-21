// server.js
const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('../db.json');
const middlewares = jsonServer.defaults();
const port = 3001;

server.use(middlewares);
server.use(jsonServer.bodyParser);

server.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Add custom routes here if needed
server.use(router);

server.listen(port, () => {
  console.log(`JSON Server is running on port ${port}`);
});