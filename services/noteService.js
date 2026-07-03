    const Note = require('../models/Note');

    const createNote = async (data, userId) => {
    const note = await Note.create({
        ...data,
        userId,
    });
    return note;
    };

    const getNotes = async (filter, sortOptions, skip, limitNum) => {
    const notes = await Note.find(filter)
        .sort(sortOptions)
        .skip(skip)
        .limit(limitNum);

    const totalNotes = await Note.countDocuments(filter);
    const totalPages = Math.ceil(totalNotes / limitNum);

    return { notes, totalNotes, totalPages };
    };

    const getNoteById = async (noteId, userId) => {
    const note = await Note.findById(noteId);
    if (!note || note.userId.toString() !== userId.toString()) {
        return null;
    }
    await note.incrementViews();
    return note;
    };

    const updateNote = async (noteId, userId, data) => {
    const note = await Note.findById(noteId);
    if (!note || note.userId.toString() !== userId.toString()) {
        return null;
    }

    note.title = data.title || note.title;
    note.content = data.content || note.content;
    note.description = data.description || note.description;
    note.category = data.category || note.category;
    note.tags = data.tags || note.tags;
    note.status = data.status || note.status;
    note.color = data.color || note.color;

    if (data.isPinned !== undefined) {
        note.isPinned = data.isPinned;
    }

    return await note.save();
    };

    const togglePin = async (noteId, userId) => {
    const note = await Note.findById(noteId);
    if (!note || note.userId.toString() !== userId.toString()) {
        return null;
    }
    return await note.pin();
    };

    const archiveNote = async (noteId, userId) => {
    const note = await Note.findById(noteId);
    if (!note || note.userId.toString() !== userId.toString()) {
        return null;
    }
    return await note.archive();
    };

    const deleteNote = async (noteId, userId) => {
    const note = await Note.findById(noteId);
    if (!note || note.userId.toString() !== userId.toString()) {
        return null;
    }
    await note.softDelete();
    return true;
    };

    module.exports = {
    createNote,
    getNotes,
    getNoteById,
    updateNote,
    togglePin,
    archiveNote,
    deleteNote,
    };