import express from 'express';

import { login, keepAlive, logout } from '../controllers/sessionController.js';

const router = express.Router();

router.post('/', login);

router.put('/:id', keepAlive);

router.delete('/:id', logout);

export default router;