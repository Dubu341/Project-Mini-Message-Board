const express = require("express");
const app = express();
const path = require("node:path");


const assetsPath = path.join(__dirname, "public");
const indexRouter = require("./routes/index");
const newMessageRouter = require("./routes/new");

app.use(express.static(assetsPath));
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/new", newMessageRouter);

const PORT = 3000;
app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`listening on port ${PORT}!`);
});
