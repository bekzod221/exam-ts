"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userRoutes_1 = __importDefault(require("./userRoutes"));
const groupRoutes_1 = __importDefault(require("./groupRoutes"));
const groupStudentRoutes_1 = __importDefault(require("./groupStudentRoutes"));
const mainRouter = (0, express_1.Router)();
mainRouter.use('/users', userRoutes_1.default);
mainRouter.use('/groups', groupRoutes_1.default);
mainRouter.use('/group-students', groupStudentRoutes_1.default);
exports.default = mainRouter;
//# sourceMappingURL=index.js.map