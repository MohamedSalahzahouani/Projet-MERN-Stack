// server/routes/eventRoute.js

import express from 'express';
import eventCon from '../controllers/eventCon.js';
import verifyToken from './verifyToken.js';

const router = express.Router();

// Define your routes here
router.get('/', verifyToken, eventCon.getAllEvents);

router.get('/:id', verifyToken, eventCon.getEventById);

router.post('/', verifyToken, eventCon.createEvent);

router.put('/:id', verifyToken, eventCon.updateEvent);

router.delete('/:id', verifyToken, eventCon.deleteEvent);

export default router;
