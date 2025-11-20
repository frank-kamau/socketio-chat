const express = require('express');
const Note = require('../models/Notes');
const router = express.Router();

// GET /api/notes?userId=abc123 -> List (optionally filter by userId) => READ
router.get('/', async (req, res) => {
    // NOTE: userId comes from query params, not the request body
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const notes = await Note.find(filter).sort({ createdAt: -1 });
    res.json(notes);
});

// POST /api/notes -> Create (optionally attach userId) => CREATE
router.post('/', async (req, res) => {
    const { title, content, userId } = req.body;

    if(!title) return res.status(400).json({ message: 'Title is required' });

    const note = await Note.create({ title, content, userId });
    res.status(201).json(note);
});

// PUT /api/notes/:id UPDATE
router.put("/:id", async (req, res) => {
    const { id } = req.params;
    const { title, content } = req.body;

    const updated = await Note.findByIdAndUpdate(id, {$set: { title, content}}, 
        { new: true }
    );

    if (!updated) return res.status(404).json({ message: "Note not found" });
    res.json(updated);


});

//DELETE
router.delete("/:id", async (req, res) => {
    const { id } = req.params;
    const result = await Note.deleteOne({ _id: id });
    if (result.deletedOne === 0) return res.status(404).json({ message: "There is nothing here to delete" });
    res.json({ ok: true});
});

module.exports = router;