"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const groupController_1 = require("../controllers/groupController");
const groupRouter = (0, express_1.Router)();
groupRouter.post('/', groupController_1.createGroup);
groupRouter.get('/', groupController_1.getAllGroups);
groupRouter.get('/:id', groupController_1.getGroupById);
groupRouter.put('/:id', groupController_1.updateGroup);
groupRouter.delete('/:id', groupController_1.deleteGroup);
exports.default = groupRouter;
//# sourceMappingURL=groupRoutes.js.map