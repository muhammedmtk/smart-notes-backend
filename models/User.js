const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        trim: true,
        minlength: [3, 'name can not be less than 3'],
        maxlength: [50, 'name can not be more than 50'],
    },
    email: {
        type: String,
        required: [true, 'please provide an email'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email',
        ],
    },
    password: {
        type: String,
        required: [true, 'please provide a password'],
        minlength: 6,
        select: false,
    },
    profileImage: {
        type: String,
        default: '',
    },
    isActive: {
        type: Boolean,
        default: true,
    }
},
{
    timestamps: true,
});


userSchema.post('save', function(error, doc, next){
    if (error.name === 'MongoServerError' && error.code === 11000){
        next(new Error('this email is already exist'))
    } else {
        next(error);
    }
})

//Hash password before saving
userSchema.pre('save', async function () {
    if (!this.isModified('password')){
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    
});

userSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.methods.toJSON = function() {
    const user = this.toObject();
    delete user.password;
    return user;
}

module.exports = mongoose.model('User', userSchema);







