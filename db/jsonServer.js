import jsonServer from "json-server";
import auth from "json-server-auth";

const jsonServer = require("json-server");
const auth = require("json-server-auth");

const app = jsonServer.create();
const router = jsonServer.router("db/db.json");
const middlewares = jsonServer.defaults();

app.db = router.db;

app.use(middlewares);
app.use(jsonServer.bodyParser);

app.use(auth);
app.use(router);

app.listen(3000, () => {
  console.log("JSON Server is running on port 3000");
});
