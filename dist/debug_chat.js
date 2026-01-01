"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const run = async () => {
    try {
        await mongoose_1.default.connect(process.env.MONGO_URI || 'mongodb+srv://crewbella:crewbella@cluster0.w3u08.mongodb.net/test');
        console.log('Connected to DB');
        const collections = await mongoose_1.default.connection.db.listCollections().toArray();
        const collectionNames = collections.map(c => c.name);
        if (collectionNames.includes('chat explorer')) {
            const chats = await mongoose_1.default.connection.db.collection('chat explorer').find().limit(1).toArray();
            require('fs').writeFileSync('debug_output.json', JSON.stringify({
                sample: chats[0]
            }, null, 2));
            console.log('Done writing');
        }
        else {
            console.log('Chat explorer not found');
        }
        process.exit(0);
    }
    catch (e) {
        console.error(e);
        process.exit(1);
    }
};
run();
