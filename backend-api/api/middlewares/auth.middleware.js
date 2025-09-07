const debug = require("debug");
const log = debug("app:auth-middleware");
const sanitizerHelper = require("../helpers/sanitizer.helper");
const errorHandler = require("../../config/errors");

class AuthMiddleware {
  async validateApiKey(req, res, next) {
    let api_key = req.get("API-KEY");
    if (!api_key) {
      var response = errorHandler["API_KEY_INVALID"];
      log(response);
      res.status(400).json(response);
      return;
    }
    if (sanitizerHelper.undefinedOrNull(api_key) || api_key != process.env.API_KEY) {
      var response = errorHandler["WRONG_API_KEY"];
      res.status(400).json(response);
      return;
    } else {
      next();
    }
  }
}

module.exports = new AuthMiddleware();
