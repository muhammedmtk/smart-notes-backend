    const Note = require('../models/Note');
    const noteService = require('../services/noteService');

    const createNote = async (req, res) => {
    try {
        const note = await noteService.createNote(req.body, req.user._id);
        res.status(201).json(note);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
    };

    const isValidFilter = (value) =>
      value !== undefined && value !== null && value !== '' && value !== 'all';

    const getNotes = async (req, res) => {
  try {
    const {
      search,
      category,
      status,
      isPinned,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 10,
    } = req.query;

    const filter = { userId: req.user._id };

    if (isValidFilter(search)) {
      filter.$text = { $search: search };
    }

    if (isValidFilter(category)) {
      filter.category = category;
    }

    if (isValidFilter(status)) {
      filter.status = status;
    }

    if (isPinned !== undefined && isPinned !== '') {
      filter.isPinned = isPinned === 'true';
    }

    const pageNum = parseInt(page, 10);
    const limitNum = parseInt(limit, 10);
    const skip = (pageNum - 1) * limitNum;

    const sortOptions = { isPinned: -1, [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const notes = await Note.find(filter)
      .sort(sortOptions)
      .skip(skip)
      .limit(limitNum);

    const totalNotes = await Note.countDocuments(filter);
    const totalPages = Math.ceil(totalNotes / limitNum);

    res.json({
      notes,
      pagination: {
        currentPage: pageNum,
        totalPages,
        totalNotes,
        hasNextPage: pageNum < totalPages,
        hasPrevPage: pageNum > 1,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

    const getNoteById = async (req, res) => {
    try {
        const note = await noteService.getNoteById(req.params.id, req.user._id);
        if (!note) {
        return res.status(404).json({ message: 'Note not found' });
        }
        res.json(note);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    const updateNote = async (req, res) => {
    try {
        const updatedNote = await noteService.updateNote(
        req.params.id,
        req.user._id,
        req.body
        );
        if (!updatedNote) {
        return res.status(404).json({ message: 'Note not found' });
        }
        res.json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    const togglePin = async (req, res) => {
    try {
        const updatedNote = await noteService.togglePin(req.params.id, req.user._id);
        if (!updatedNote) {
        return res.status(404).json({ message: 'Note not found' });
        }
        res.json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    const archiveNote = async (req, res) => {
    try {
        const updatedNote = await noteService.archiveNote(req.params.id, req.user._id);
        if (!updatedNote) {
        return res.status(404).json({ message: 'Note not found' });
        }
        res.json(updatedNote);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    const deleteNote = async (req, res) => {
    try {
        const isDeleted = await noteService.deleteNote(req.params.id, req.user._id);
        if (!isDeleted) {
        return res.status(404).json({ message: 'Note not found' });
        }
        res.json({ message: 'Note moved to trash successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    deleteNote,
    togglePin,
    archiveNote,
    };