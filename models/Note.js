const mongoose = require('mongoose');
const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please provide a title'],
        trim: true,
        minlength: [3, 'Title cannot be less than 3 character'],
        maxlength: [100, 'Title cannot be more than 100 character'],
    },
    content: {
        type: String,
        required: [true, 'Please provide content'],
        trim: true,
        minlength: [10, 'Content must be at least 10 characters'],
        maxlength: [50000, 'Content cannot exceed 50000 characters'],
    },
    description: {
        type: String,
        trim: true,
        maxlength: [300, 'Description cannot exceed 300 character']
    },
    category: {
        type: String,
        enum:{
            values: ['Work', 'Personal', 'Ideas', 'Tasks', 'Other'],
            message: 'Category must be one of: Work, Personal, Ideas, Tasks, Other',
        },
        default: 'Other',
    },
    tags: {
        type: [String],
        default: [],
        validate: {
            validator: function(tags){
                return tags.every(tag=> typeof tag === 'string' && tag.trim().length > 0);
            },
            message: 'Tags must be non-empty strings'
        },
    },
    status: {
        type: String,
        enum: {
            values: ['Draft', 'Published', 'Archived'],
            message: 'Status must be one of: Draft, Published, Archived',
        },
        default: 'Draft',
    },
    isPinned: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    color: {
        type: String,
        enum: ['yellow', 'green', 'blue', 'pink', 'purple', 'orange'],
        default: 'yellow',
    },
    views: {
        type: Number,
        default: 0,
        min: 0,
    }
},
{
    timestamps: true,
})

noteSchema.index({title: 'text', content: 'text', tags: 'text'});
noteSchema.index({userId: 1, createdAt: -1});
noteSchema.index({category: 1, status: 1});
noteSchema.index({userId: 1, isPinned: -1, createdAt: -1});
noteSchema.index({userId: 1, isDeleted: 1});

//middelware
noteSchema.pre('save', async function() {
    if (this.tags && this.tags.length > 0){
        this.tags = [...new Set(this.tags.map(tag => tag.trim().toLowerCase()))];
    }
});

noteSchema.pre(/^find/, function() {
    if (!this.options._recursed) {
        this.where({ isDeleted: false});
    }
})

//methods
noteSchema.methods.archive = function() {
    this.status = 'Archived';
    return this.save();
}

noteSchema.methods.pin = function() {
    this.isPinned = !this.isPinned;
    return this.save();
}

noteSchema.methods.softDelete = function() {
    this.isDeleted = true;
    return this.save();
}

noteSchema.methods.incrementViews = function() {
    this.views += 1;
    return this.save();
}

noteSchema.statics.findByUser = function (userId) {
    return this.find({userId});
}

noteSchema.statics.findPublished = function (userId) {
    return this.find({userId, status: 'Published'});
}

noteSchema.statics.findPinned = function (userId) {
    return this.find({userId, isPinned: true}).sort({updatedAt: -1});
}

noteSchema.statics.findByCatetgory = function (userId, catagory) {
    return this.find({userId, category});
}

noteSchema.virtual('wordCount').get(function() {
    return this.content.split(/\s+/).length;
});
module.exports = mongoose.model('Note', noteSchema);