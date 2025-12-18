import Event from '../models/eventSchema.js';

const eventController = {
    // Create a new event
    createEvent: async (req, res) => {
        try {
            const { title, description, date, location, category, image } = req.body;
            const event = new Event({
                title,
                description,
                date,
                location,
                category,
                image,
                userId: req.user.id // Associate event with user
            });
            await event.save();
            res.status(201).json(event);
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    },

    // Get all events (filtered by user or all for admin)
    getAllEvents: async (req, res) => {
        try {
            let events;

            if (req.user.role === 'admin') {
                events = await Event.find().populate('userId', 'username email');
            } else {
                events = await Event.find({ userId: req.user.id });
            }
            res.json(events);
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    },

    // Get a single event by ID
    getEventById: async (req, res) => {
        try {
            const { id } = req.params;
            const event = await Event.findById(id);
            if (!event) {
                return res.status(404).json({
                    message: 'Event not found'
                });
            }
            res.json(event);
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    },

    // Update an event by ID
    updateEvent: async (req, res) => {
        try {
            const { id } = req.params;
            const { title, description, date, location, category, image } = req.body;

            // Check ownership
            const existingEvent = await Event.findById(id);
            if (!existingEvent) return res.status(404).json({ message: 'Event not found' });

            if (existingEvent.userId.toString() !== req.user.id && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Not authorized' });
            }

            const event = await Event.findByIdAndUpdate(id,
                {
                    title,
                    description,
                    date,
                    location,
                    category,
                    image
                },
                { new: true });

            res.json(event);
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    },

    // Delete an event by ID
    deleteEvent: async (req, res) => {
        try {
            const { id } = req.params;

            // Check ownership
            const existingEvent = await Event.findById(id);
            if (!existingEvent) return res.status(404).json({ message: 'Event not found' });

            if (existingEvent.userId.toString() !== req.user.id && req.user.role !== 'admin') {
                return res.status(403).json({ message: 'Not authorized' });
            }

            await Event.findByIdAndDelete(id);
            res.json({
                message: 'Event deleted successfully'
            });
        } catch (error) {
            res.status(500).json({
                error: error.message
            });
        }
    },
};

export default eventController;
