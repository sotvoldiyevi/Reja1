console.log("Web Serverni boshlash");
const express = require ("express");
const app = express();
const http = require("http");
const fs = require('fs')

let user
fs.readFile('database/user.json', 'utf-8', function (err, data) {
	if (err) {
		console.log('ERROR:', err)
		return
	} else {
		user = JSON.parse(data)
	}
})

// 1: Kirish code
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({extended: true }));

// Session code

// Views code
app.set("views", "views");
app.set("view engine", "ejs");

// Routing code

// app.get("/salom", function (req, res) {
//   res.end(`<h1 style="background: red">Hello World by Ilyosbek</h1>`);
// });

// app.get("/sovga", function (req, res) {
//   res.end(`<h1 style="background: green">Ilyosbek siz sovgalar bolimidasz</h1>`);
// });


app.post("/create-item", (req, res) =>{
  console.log(req.body);
  res.json({test: "success" });
});


app.get("/", function (req, res) {
  res.render("reja");
});


// app.get('/author', function (req, res) {
//   res.render('author', {
//     user: user,
//   });
// });
// app.get("/salom", function (req, res) {
//   res.end(`<h1 style="background: red">Hello World by Ilyosbek</h1>`);
// });

// app.get("/sovga", function (req, res) {
//   res.end(`<h1 style="background: green">Ilyosbek siz sovgalar bolimidasz</h1>`);
// });
//  (BRR: build express web server)

const server = http.createServer(app);
let PORT = 3003;
server.listen(PORT, function () {
  console.log(`The server is running successfully on port: ${PORT}, http://localhost:${PORT}`);
});
