"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.protect = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const ApiError_1 = require("../../core/ApiError");
const protect = (req, res, next) => {
    let token;
    const authHeader = req.headers.authorization;
    if (authHeader &&
        typeof authHeader === "string" &&
        authHeader.startsWith("Bearer")) {
        token = authHeader.split(" ")[1];
    }
    if (!token) {
        return next(new ApiError_1.ApiError(401, "Not authorized to access this route"));
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, process.env.JWT_SECRET || "secret");
        req.user = decoded;
        next();
    }
    catch (error) {
        return next(new ApiError_1.ApiError(401, "Not authorized to access this route"));
    }
};
exports.protect = protect;
const authorize = (...roles) => {
    return (req, res, next) => {
        var _a;
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new ApiError_1.ApiError(403, `User role ${(_a = req.user) === null || _a === void 0 ? void 0 : _a.role} is not authorized to access this route`));
        }
        next();
    };
};
exports.authorize = authorize;
