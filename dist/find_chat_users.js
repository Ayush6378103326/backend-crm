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
        const chat = await mongoose_1.default.connection.db.collection('chat explorer').findOne({});
        if (chat) {
            const keys = Object.keys(chat);
            require('fs').writeFileSync('debug_keys.txt', keys.join('\n'));
            console.log('Written keys to debug_keys.txt');
            // Also write the full doc to a separate file but maybe just 2 fields to verify
            require('fs').writeFileSync('debug_doc_sample.txt', `Sender: ${chat.senderName}\nReceiver: ${chat.receiverName}\nTo: ${chat.to}\nUser: ${chat.user}`);
        }
        else {
            console.log('No chat found');
        }
        process.exit(0);
    }
    catch (e) {
        console.error(e);
        process.exit(1);
    }
};
run();
