"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const db_1 = __importDefault(require("./db"));
const routes_1 = __importDefault(require("./routes"));
require("./models");
dotenv_1.default.config();
const application = (0, express_1.default)();
const PORT = process.env.PORT || 3000;
application.use(express_1.default.json());
application.use(express_1.default.urlencoded({ extended: true }));
application.use('/api', routes_1.default);
application.get('/health', (req, res) => {
    res.json({
        success: true,
        message: 'Server is running',
        timestamp: new Date().toISOString(),
    });
});
application.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Something went wrong!',
    });
});
application.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'Route not found',
    });
});
const initializeServer = async () => {
    try {
        await db_1.default.authenticate();
        console.log('Database connection established successfully.');
        await db_1.default.sync({ force: false });
        console.log('Database synchronized successfully.');
        application.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
            console.log(`Health check: http://localhost:${PORT}/health`);
            console.log(`API base URL: http://localhost:${PORT}/api`);
        });
    }
    catch (error) {
        console.error('Unable to start server:', error);
        process.exit(1);
    }
};
initializeServer();
exports.default = application;
//# sourceMappingURL=app.js.map