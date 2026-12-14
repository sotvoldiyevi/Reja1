const http = require("http");
const mongodb = require("mongodb");


let db;
const connectionString = "mongodb+srv://sotvoldiyevilyosbek_db_user:EFKXjC4HRZ9dCmGX@umumiycluster.lu8egy0.mongodb.net/reja"

mongodb.connect(
  connectionString,
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  },
  (err, client) => {
    if (err) {
      console.error("MongoDB ulanish xatosi:", err.message);
      return;
    }

    console.log("MongoDB connection succeeded");
    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
    const PORT = 3013;

    server.listen(PORT, () => {
      console.log(
        `Server http://localhost:${PORT} manzilida ishlayapti`
      );
    });
  }
);
