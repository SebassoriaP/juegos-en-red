import express from 'express';

import { register, listUsers, findUser } from '../controllers/userController.js';

const router = express.Router();

router.post('/', register);

router.get('/', listUsers);

router.get('/:id', findUser);

export default router;