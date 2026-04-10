import { Request, Response } from 'express';
import Room from '../models/Room';

export const getRooms = async (req: Request, res: Response): Promise<void> => {
  try {
    const rooms = await Room.find().populate('departmentId', 'name');
    res.json(rooms);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createRoom = async (req: Request, res: Response): Promise<void> => {
  const { name, departmentId } = req.body;

  try {
    const existing = await Room.findOne({ name });
    if (existing) {
      res.status(400).json({ message: 'Room already exists' });
      return;
    }

    const room = await Room.create({ name, departmentId });
    res.status(201).json(room);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
