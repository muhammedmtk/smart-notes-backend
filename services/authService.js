const User = require('../models/User');

const registerUserService = async (userData) => {
    const userExists = await User.findOne({ email: userData.email });
    if (userExists) {
        throw new Error('User already exists');
    }
    
    const user = await User.create({
        name: userData.name,
        email: userData.email,
        password: userData.password,
        profileImage: userData.profileImage || ''
    });
    
    return user;
};

const loginUserService = async (email, password) => {

const user = await User.findOne({ email }).select('+password');
if (!user) {
    throw new Error('Wrong email or password');
}
const isPasswordMatch = await user.comparePassword(password);
if (!isPasswordMatch) {
    throw new Error('Wrong email or password');
}
return user;
};

const getUserByIdService = async (userId) => {
const user = await User.findById(userId);
if (!user) {
    throw new Error('User not found');
}
return user;
};

const updateProfileService = async (userId, updateData) => {

if (updateData.email) {
    const existingUser = await User.findOne({ email: updateData.email });
    if (existingUser && existingUser._id.toString() !== userId.toString()) {
    throw new Error('Email already in use');
    }
}

const user = await User.findById(userId);
if (!user) {
    throw new Error('User not found');
}


user.name = updateData.name || user.name;
user.email = updateData.email || user.email;

if (updateData.password && updateData.password.trim() !== '') {
    if (updateData.password.length < 6) {
    throw new Error('Password must be at least 6 characters');
    }
    user.password = updateData.password;
}

if (updateData.profileImage !== undefined && updateData.profileImage !== '') {
    user.profileImage = updateData.profileImage;
}

return await user.save();
};

module.exports = {
registerUserService,
loginUserService,
getUserByIdService,
updateProfileService,
};