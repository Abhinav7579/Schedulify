"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDepartment = exports.getDepartments = void 0;
const Department_1 = __importDefault(require("../models/Department"));
const getDepartments = async (req, res) => {
    try {
        const departments = await Department_1.default.find();
        res.json(departments);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.getDepartments = getDepartments;
const createDepartment = async (req, res) => {
    const { name } = req.body;
    try {
        const existing = await Department_1.default.findOne({ name });
        if (existing) {
            res.status(400).json({ message: 'Department already exists' });
            return;
        }
        const department = await Department_1.default.create({ name });
        res.status(201).json(department);
    }
    catch (error) {
        res.status(500).json({ message: error.message });
    }
};
exports.createDepartment = createDepartment;
