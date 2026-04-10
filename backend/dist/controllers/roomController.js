"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRoom = exports.getRooms = void 0;
const Room_1 = __importDefault(require("../models/Room"));
const getRooms = async (req, res) => {
    try {
        const rooms = await Room_1.default.find().populate('departmentId', 'name');
        res.json(rooms);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getRooms = getRooms;
const createRoom = async (req, res) => {
    const { name, departmentId } = req.body;
    try {
        const existing = await Room_1.default.findOne({ name });
        if (existing) {
            res.status(400).json({ message: 'Room already exists' });
            return;
        }
        const room = await Room_1.default.create({ name, departmentId });
        res.status(201).json(room);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createRoom = createRoom;
