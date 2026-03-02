"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const auth_service_1 = require("./auth.service");
const asyncHandler_1 = require("../../core/asyncHandler");
const ApiResponse_1 = require("../../core/ApiResponse");
const authService = new auth_service_1.AuthService();
exports.register = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield authService.register(req.body);
    res
        .status(201)
        .json(new ApiResponse_1.ApiResponse(201, user, "User registered successfully"));
}));
exports.login = (0, asyncHandler_1.asyncHandler)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { user, token } = yield authService.login(req.body);
    res
        .status(200)
        .json(new ApiResponse_1.ApiResponse(200, { user, token }, "Login successful"));
}));
