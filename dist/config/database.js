"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDatabase = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const env_1 = require("./env");
const connectDatabase = async () => {
    const { MONGO_URI } = env_1.env;
    if (!MONGO_URI) {
        throw new Error('MONGO_URI is required to connect to the Crewbella database');
    }
    await mongoose_1.default.connect(MONGO_URI);
    console.info('Connected to Crewbella MongoDB');
};
exports.connectDatabase = connectDatabase;
