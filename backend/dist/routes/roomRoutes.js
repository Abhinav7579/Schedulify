"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const roomController_1 = require("../controllers/roomController");
const auth_1 = require("../middleware/auth");
const roles_1 = require("../middleware/roles");
const router = express_1.default.Router();
router.route('/')
    .get(auth_1.protect, roomController_1.getRooms)
    .post(auth_1.protect, (0, roles_1.restrictTo)('super_admin'), roomController_1.createRoom);
exports.default = router;
