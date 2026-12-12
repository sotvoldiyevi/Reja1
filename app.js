console.log("Web Serverni boshlash");
const express = require ("express");
const app = express();
// const http = require("http");
const fs = require('fs')

// let user
// fs.readFile('database/user.json', 'utf-8', function (err, data) {
// 	if (err) {
// 		console.log('ERROR:', err)
// 		return
// 	} else {
// 		user = JSON.parse(data)
// 	}
// })

// MongoDB Connect
const db = require("./server").db();
const mongodb = require("mongodb");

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


app.post("/create-item", (req, res) => {
  console.log("user entered /create-item");
  console.log(req.body);
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({reja: new_reja}, (err, data) => {
    res.json(data.ops[0]);
    // console.log(data.ops);
    // if(err) {
    //   console.log(err);
    //   res.end('something went wrong');
    // } else {
    //   res.end("successfully added");
    // }
  });
  // res.end("success");
  // res.json({test: "success" });
});

app.post("/delete-item", (req, res) => {
  const id = req.body.id;
  db.collection("plans").deleteOne({ _id: new mongodb.ObjectId(id)},
  function(err, data) {
     res.json({state: "success"});
    }
  );
  // console.log(id);
  // res.end("done");
});


app.post("/delete-all", (req, res) => {
  if (req.body.delete_all) {
    db.collection("plans").deleteMany({}, function (err, data) {
      if (err) {
        console.log(err);
        return res.json({ state: "error" });
      }

      res.json({ state: "hamma rejalar ochirildi" });
    });
  }
});


app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log("data");
  db.collection("plans").findOneAndUpdate({_id: new mongodb.ObjectId(data.id) }, {$set: {reja: data.new_input} }, function(err, data) {
    res.json({state: "success"});
  });
  // res.end("done");
});


app.get("/", function (req, res) {
  console.log("user entered /");
  db.collection("plans")
    .find()
    .toArray((err, data) => {
      if (err) {
        console.log(err);
        res.end("something went wrong");
      } else {
        res.render("reja", { items: data });
      }
    })
});

module.exports = app;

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


