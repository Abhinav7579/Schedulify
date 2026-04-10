"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSlotSubject = exports.createOrUpdateTimetable = exports.getTimetables = void 0;
const Timetable_1 = __importDefault(require("../models/Timetable"));
const getTimetables = async (req, res) => {
    try {
        const { roomId } = req.query;
        let query = {};
        if (roomId)
            query = { roomId };
        const timetables = await Timetable_1.default.find(query).populate('slots.departmentId', 'name');
        res.json(timetables);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getTimetables = getTimetables;
// Super Admin assigning department to slots for a room and a day
const createOrUpdateTimetable = async (req, res) => {
    const { roomId, day, slots } = req.body;
    try {
        let timetable = await Timetable_1.default.findOne({ roomId, day });
        if (timetable) {
            timetable.slots = slots;
            await timetable.save();
        }
        else {
            timetable = await Timetable_1.default.create({ roomId, day, slots });
        }
        res.json(timetable);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createOrUpdateTimetable = createOrUpdateTimetable;
// Department admin updating subject of a specific slot they own
const updateSlotSubject = async (req, res) => {
    const { timetableId, slotId, subject } = req.body;
    const user = req.user;
    try {
        const timetable = await Timetable_1.default.findById(timetableId);
        if (!timetable) {
            res.status(404).json({ message: 'Timetable not found' });
            return;
        }
        const slot = timetable.slots.find((s) => s._id && s._id.toString() === slotId);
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
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.updateSlotSubject = updateSlotSubject;
