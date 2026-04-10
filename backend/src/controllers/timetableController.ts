import { Response } from 'express';
import Timetable from '../models/Timetable';
import { AuthRequest } from '../middleware/auth';

export const getTimetables = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { roomId } = req.query;
    let query = {};
    if (roomId) query = { roomId };

    const timetables = await Timetable.find(query).populate('slots.departmentId', 'name');
    res.json(timetables);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Super Admin assigning department to slots for a room and a day
export const createOrUpdateTimetable = async (req: AuthRequest, res: Response): Promise<void> => {
  const { roomId, day, slots } = req.body;

  try {
    let timetable = await Timetable.findOne({ roomId, day });

    if (timetable) {
      timetable.slots = slots;
      await timetable.save();
    } else {
      timetable = await Timetable.create({ roomId, day, slots });
    }

    res.json(timetable);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

// Department admin updating subject of a specific slot they own
export const updateSlotSubject = async (req: AuthRequest, res: Response): Promise<void> => {
  const { timetableId, slotId, subject } = req.body;
  const user = req.user;

  try {
    const timetable = await Timetable.findById(timetableId);
    if (!timetable) {
      res.status(404).json({ message: 'Timetable not found' });
      return;
    }

    const slot = timetable.slots.find((s: any) => s._id && s._id.toString() === slotId);
    if (!slot) {
      res.status(404).json({ message: 'Slot not found' });
      return;
    }

    // Role check: Admin can do anything, Dept admin can only update their own dept slots
    if (user.role !== 'super_admin' && String(slot.departmentId) !== String(user.departmentId)) {
      res.status(403).json({ message: 'You can only edit slots assigned to your department' });
      return;
    }

    slot.subject = subject;
    await timetable.save();

    res.json(timetable);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
