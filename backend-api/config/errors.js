'use strict';

const ERRORS = {
    "WRONG_API_KEY": {
        "success": false,
        "message": "Wrong api key provided."
    },
    "API_KEY_INVALID": {
        "success": false,
        "message": "API key is missing or invalid. Try updating your application."
    },
    "DATABASE_ERROR": {
        "success": false,
        "message": "Internal database error."
    },
    "INTERNAL_SERVER_ERROR": {
        "success": false,
        "message": "Internal server error."
    },
    "SERVER_ERROR": {
        "success": false,
        "message": "Internal server error."
    },
    "INVALID_DATE": {
        "success": false,
        "message": "Invalid date format."
    },
    "INVALID_USER": {
        "success": false,
        "message": "You are not authorized user."
    },
    "USER_DUPLICATE": {
        "success": false,
        "message": "Email already exists."
    },
    "INVALID_EMAIL": {
        "success": false,
        "message": "Email address is missing."
    },
    "BAD_REQUEST": {
        "success": false,
        "message": "Invalid Request."
    }
};

module.exports = ERRORS;