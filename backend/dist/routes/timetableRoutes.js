"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const timetableController_1 = require("../controllers/timetableController");
const auth_1 = require("../middleware/auth");
const roles_1 = require("../middleware/roles");
const router = express_1.default.Router();
router.route('/')
    .get(auth_1.protect, timetableController_1.getTimetables)
    .post(auth_1.protect, (0, roles_1.restrictTo)('super_admin'), timetableController_1.createOrUpdateTimetable);
router.put('/slot', auth_1.protect, timetableController_1.updateSlotSubject);
exports.default = router;
