import { Schema, model, Document } from 'mongoose';

const chatMessageSchema = new Schema(
  {
    senderName: { type: String, required: true },
    receiverName: { type: String, required: true },
    message: { type: String, required: true },
    time: { type: String }, // Assuming this holds the date/time string
    status: { type: String }
  },
  { versionKey: false, collection: 'chat explorer' }
);

export interface IChatMessage extends Document {
  senderName: string;
  receiverName: string;
  message: string;
  time: string;
  status: string;
}

export const ChatMessage = model<IChatMessage>('ChatMessage', chatMessageSchema);
