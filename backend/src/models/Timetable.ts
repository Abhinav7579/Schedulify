import mongoose, { Document, Schema } from 'mongoose';

export interface ISlot {
  timeStart: string; // e.g., '09:00'
  timeEnd: string; // e.g., '10:00'
  departmentId?: mongoose.Types.ObjectId; // Assigned by Super Admin
  subject?: string; // Assigned by Dept Admin
}

export interface ITimetable extends Document {
  roomId: mongoose.Types.ObjectId;
  day: string; // 'Monday', 'Tuesday', etc.
  slots: ISlot[];
}

const SlotSchema = new Schema<ISlot>({
  timeStart: { type: String, required: true },
  timeEnd: { type: String, required: true },
  departmentId: { type: Schema.Types.ObjectId, ref: 'Department' },
  subject: { type: String },
});

const TimetableSchema = new Schema<ITimetable>({
  roomId: { type: Schema.Types.ObjectId, ref: 'Room', required: true },
  day: { type: String, required: true },
  slots: [SlotSchema],
}, { timestamps: true });

// Ensure unique timetable per day per room
TimetableSchema.index({ roomId: 1, day: 1 }, { unique: true });

export default mongoose.model<ITimetable>('Timetable', TimetableSchema);
