const http = require("http");
const mongodb = require("mongodb");


let db;
const connectionString = "mongodb+srv://sotvoldiyevilyosbek_db_user:EFKXjC4HRZ9dCmGX@umumiycluster.lu8egy0.mongodb.net/reja"

mongodb.connect(connectionString, {
  userNewUrlParser: true,
   useUnifiedTopology: true,
}, (err, client) => {
   if (err) console.log("ERROR on connection MongoDB");
  else {
    console.log("ERROR connection succeed")
    module.exports = client;
    const app = require("./app");
    const server = http.createServer(app);
    let PORT = 3003;
    server.listen(PORT, function () {
     console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
    });
  }
});
