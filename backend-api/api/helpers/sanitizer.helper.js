'use strict';

let _= require('lodash');
/**
 * Check for null or undefined value of argument
 */
let undefinedOrNull = arg =>  (typeof arg === 'undefined' || arg === null)

let isEmpty = arg =>  _.isEmpty(arg);

/**
 * sanitize a string containing a JSON object
 *
 * @param sanitizeObject - object to be sanitized
 * @param sanitizeDefault - default object, in case the sanitizeObject is incorrect. for instance [], {}
 *
 * @return sanitized object
 */
let sanitize = (sanitizeObject, sanitizeDefault) => {

    if (sanitizeObject == null || typeof (sanitizeObject) === 'undefined' || sanitizeObject === '') {
        sanitizeObject = JSON.stringify(sanitizeDefault);
    }

    try {
        sanitizeObject = JSON.parse(sanitizeObject);
    } catch (e) {
        sanitizeObject = sanitizeDefault;
    }

    return sanitizeObject;
};

/**
 * sanitize a JSON object
 */
let sanitizeJSON = (sanitizeObject, sanitizeDefault) => {
    if (sanitizeObject == null || typeof (sanitizeObject) === 'undefined' || sanitizeObject === '') {
        sanitizeObject = sanitizeDefault;
    }

    return sanitizeObject;
};

/**
 * sanitize a JSON as string
 */
let sanitizeJSONAsString = (sanitizeObject, sanitizeDefault) => {
    if (sanitizeObject == null || typeof (sanitizeObject) === 'undefined' || sanitizeObject === '') {
        sanitizeObject = sanitizeDefault;
    }

    try {
        return JSON.stringify(sanitizeObject);
    } catch(e) {
        return JSON.stringify(sanitizeDefault);
    }
};

let getUniqueTimeStamp = (value, padding) => {

    padding = padding && !isNaN(padding) ? padding : 2;

    var hex = Number(Math.abs(value))
        .toString(36);

    while (hex.length < padding) {
        hex = "0" + hex;
    }

    var uniqueString = hex.substr(0, padding);
    return uniqueString.toUpperCase();
}

module.exports = {
    undefinedOrNull : undefinedOrNull,
    isEmpty         : isEmpty,
    sanitize        : sanitize,
    sanitizeJSON    : sanitizeJSON,
    sanitizeJSONAsString : sanitizeJSONAsString,
    getUniqueTimeStamp : getUniqueTimeStamp
};
