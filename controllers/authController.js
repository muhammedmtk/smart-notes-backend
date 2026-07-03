    const authService = require('../services/authService');
    const generateToken = require('../utils/generateToken');

const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};
        
        const profileImage = req.file ? `/uploads/${req.file.filename}` : '';

        const user = await authService.registerUserService({
            name,
            email,
            password,
            profileImage
        });

        res.status(201).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            profileImage: user.profileImage,
            token: generateToken(user._id),
        });
    } catch (error) {
        const statusCode = error.message === 'User already exists' ? 400 : 500;
        res.status(statusCode).json({ message: error.message });
    }
};

    const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await authService.loginUserService(email, password);

        res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        token: generateToken(user._id),
        });
    } catch (error) {
        const statusCode = error.message === 'Wrong email or password' ? 401 : 500;
        res.status(statusCode).json({ message: error.message });
    }
    };

    const getMe = async (req, res) => {
    try {
        const user = await authService.getUserByIdService(req.user._id);

        res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
    };

    const updateProfile = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        const updateData = {};
        if (name !== undefined && name !== '') {
            updateData.name = name;
        }
        if (email !== undefined && email !== '') {
            updateData.email = email;
        }
        if (password !== undefined && password.trim() !== '') {
            updateData.password = password;
        }
        if (req.file) {
            updateData.profileImage = `/uploads/${req.file.filename}`;
        }

        const user = await authService.updateProfileService(req.user._id, updateData);

        res.status(200).json({
        _id: user._id,
        name: user.name,
        email: user.email,
        profileImage: user.profileImage,
        token: generateToken(user._id),
        });
    } catch (error) {
        const statusCode =
        error.message === 'User not found' ||
        error.message === 'Email already in use' ||
        error.message === 'Password must be at least 6 characters'
            ? 400
            : 500;
        res.status(statusCode).json({ message: error.message });
    }
    };

    module.exports = { registerUser, loginUser, getMe, updateProfile };