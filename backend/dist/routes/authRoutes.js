"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const authController_1 = require("../controllers/authController");
const auth_1 = require("../middleware/auth");
const roles_1 = require("../middleware/roles");
const router = express_1.default.Router();
router.post('/login', authController_1.login);
router.post('/register', auth_1.protect, (0, roles_1.restrictTo)('super_admin'), authController_1.registerAdmin);
router.get('/me', auth_1.protect, authController_1.getMe);
exports.default = router;
