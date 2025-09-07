const debug = require("debug");
const log = debug("app:body-middleware");
const { validationResult } = require("express-validator");

class BodyValidationMiddleware {
  verifyBodyFieldsErrors(req, res, next) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      log(errors.array());
      return res.status(400).send({ errors: errors.array() });
    }
    next();
  }
}

module.exports = new BodyValidationMiddleware();
