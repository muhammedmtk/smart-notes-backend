const express = require('express');
const router = express.Router();
const {protect} = require('../middleware/authMiddleware');

const {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote,
    togglePin,
    archiveNote
} = require('../controllers/noteController');

router.route('/')
    .post(protect, createNote)
    .get(protect, getNotes);

router.route('/:id')
    .get(protect, getNoteById)
    .patch(protect, updateNote)
    .delete(protect, deleteNote);

router.patch('/:id/pin', protect, togglePin);
router.patch('/:id/archive', protect, archiveNote);

module.exports = router;