import express from 'express';

import { startMatch, findMatch, modifyMatch } from '../controllers/matchController.js';

const router = express.Router();

router.post('/', startMatch);

router.get('/:id', findMatch);

router.put('/:id', modifyMatch);

export default router;