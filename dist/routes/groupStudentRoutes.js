"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const groupStudentController_1 = require("../controllers/groupStudentController");
const groupStudentRouter = (0, express_1.Router)();
groupStudentRouter.post('/add', groupStudentController_1.addStudentToGroup);
groupStudentRouter.post('/remove', groupStudentController_1.removeStudentFromGroup);
groupStudentRouter.get('/student/:studentId', groupStudentController_1.getStudentGroups);
groupStudentRouter.get('/group/:groupId', groupStudentController_1.getGroupStudents);
exports.default = groupStudentRouter;
//# sourceMappingURL=groupStudentRoutes.js.map