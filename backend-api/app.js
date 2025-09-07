var createError = require("http-errors");
var express = require("express");
var cors = require('cors');
var path = require("path");
var cookieParser = require("cookie-parser");
const morganMiddleware = require("./api/middlewares/morgan.middleware");
var authMiddleware = require("./api/middlewares/auth.middleware");

var app = express();
app.use(
  cors({
    origin: true,
    credentials: true
  })
);

var indexRouter = require("./api/routes/index");
var feedsRouter = require("./api/routes/feeds.route");
var articlesRouter = require("./api/routes/articles.route");

require('dotenv').config();

// view engine setup
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "jade");

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, "public")));

app.use(authMiddleware.validateApiKey);
app.use("/", indexRouter);
app.use("/feeds", morganMiddleware, feedsRouter);
app.use("/articles", morganMiddleware, articlesRouter);

// catch 404 and forward to error handler
app.use(function (req, res, next) {
  next(createError(404));
});

// error handler
app.use(function (err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get("env") === "development" ? err : {};

  // render the error page
  res
    .status(err.status || 500)
    .send({ success: false, message: err?.message || "Internal server error" });
  // res.render('error');
});

module.exports = app;
