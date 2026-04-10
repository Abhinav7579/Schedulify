"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const dotenv_1 = __importDefault(require("dotenv"));
const User_1 = __importDefault(require("../models/User"));
dotenv_1.default.config();
const seedSuperAdmin = async () => {
    try {
        const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/timetable';
        await mongoose_1.default.connect(uri);
        const existingAdmin = await User_1.default.findOne({ role: 'super_admin' });
        if (existingAdmin) {
            console.log('Super Admin already exists.');
            process.exit(0);
        }
        const salt = await bcryptjs_1.default.genSalt(10);
        const hashedPassword = await bcryptjs_1.default.hash('admin123', salt);
        await User_1.default.create({
            name: 'Super Admin',
            email: 'admin@timetable.com',
            password: hashedPassword,
            role: 'super_admin',
        });
        console.log('Super Admin created successfully. (Email: admin@timetable.com, Password: admin123)');
        process.exit(0);
    }
    catch (error) {
        console.error('Error seeding data:', error);
        process.exit(1);
    }
};
seedSuperAdmin();
