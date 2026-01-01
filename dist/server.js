"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const database_1 = require("./config/database");
const env_1 = require("./config/env");
const bootstrap = async () => {
    const app = (0, app_1.default)();
    try {
        await (0, database_1.connectDatabase)();
        app.listen(env_1.env.PORT, () => {
            console.info(`Crewbella CRM backend running on http://localhost:${env_1.env.PORT}`);
        });
    }
    catch (error) {
        console.error('Failed to start backend', error);
        process.exit(1);
    }
};
bootstrap();
