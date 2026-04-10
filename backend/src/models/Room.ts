import mongoose, { Document, Schema } from 'mongoose';

export interface IRoom extends Document {
  name: string;
  departmentId?: mongoose.Types.ObjectId; // Optional default department for a room
}

const RoomSchema = new Schema<IRoom>({
  name: { type: String, required: true, unique: true },
  departmentId: { type: Schema.Types.ObjectId, ref: 'Department' },
}, { timestamps: true });

export default mongoose.model<IRoom>('Room', RoomSchema);
