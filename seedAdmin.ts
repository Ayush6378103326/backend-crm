import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from './src/models/User';
import { BoostPurchase } from './src/models/BoostPurchase';
import { TicketPurchase } from './src/models/TicketPurchase';
import { JobPost } from './src/models/JobPost';
import { JobApplication } from './src/models/JobApplication';
import { ChatMessage } from './src/models/ChatMessage';
import crypto from 'crypto';

dotenv.config();

const seedMultiUser = async () => {
    try {
        const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/crewbella';
        await mongoose.connect(mongoUri);
        console.log('Connected to MongoDB');

        // Helper
        const generateId = () => crypto.randomBytes(12).toString('hex');
        const randomDate = (daysAgo: number) => {
            const date = new Date();
            date.setDate(date.getDate() - Math.floor(Math.random() * daysAgo));
            date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));
            return date;
        };

        // 1. Clear old data except users
        // NOTE: With 13k users, maybe do not create new dummy users if they exist.
        // await BoostPurchase.deleteMany({});
        // await JobPost.deleteMany({});
        // await JobApplication.deleteMany({});
        // await TicketPurchase.deleteMany({});
        await ChatMessage.deleteMany({}); // Only clearing chats as per user request to fix Chat Checker
        console.log('Cleared Chat History');

        // 2. Chat Generation
        const chatScript = [
            "Hi, is this position still open?",
            "Yes, it is! Are you interested?",
            "Definitely. I submitted my application.",
            "Great, I'll review it today.",
            "Thanks! When can I expect a response?",
            "By end of week likely.",
            "Perfect, looking forward to it."
        ];

        async function createConversation(nameA: string, nameB: string, script: string[]) {
            const conversationStart = new Date();
            conversationStart.setDate(conversationStart.getDate() - Math.floor(Math.random() * 5));

            for (let j = 0; j < script.length; j++) {
                const isUserASender = j % 2 === 0;
                const sender = isUserASender ? nameA : nameB;
                const receiver = isUserASender ? nameB : nameA;

                const time = new Date(conversationStart.getTime() + j * 60000 * 30); // 30 mins apart

                await ChatMessage.create({
                    sender: sender,
                    receiver: receiver,
                    message: script[j],
                    time: time.toISOString(),
                    status: 'read'
                });
            }
        }

        // STRATEGY: Target the requested users specifically
        // We use regex to be insensitive to case and partial matches
        const specificUserA = await User.findOne({ name: { $regex: 'ayush', $options: 'i' } });
        const specificUserB = await User.findOne({ name: { $regex: 'gowtham', $options: 'i' } });

        if (specificUserA && specificUserB) {
            console.log(`Creating specific chat between ${specificUserA.name} and ${specificUserB.name}`);
            await createConversation(specificUserA.name, specificUserB.name, chatScript);
        } else {
            console.log('Specific targets not found via lenient search.');
        }

        // STRATEGY: Create some random chats for variety (Limit to 5)
        const randomUsers = await User.aggregate([{ $sample: { size: 10 } }]); // Pick 10 random
        for (let i = 0; i < randomUsers.length - 1; i += 2) {
            await createConversation(randomUsers[i].name, randomUsers[i + 1].name, chatScript);
        }
        console.log('Created random chats.');

        console.log('Seeding Complete.');
        process.exit(0);
    } catch (error) {
        console.error('Seeding failed:', error);
        process.exit(1);
    }
};

seedMultiUser();
