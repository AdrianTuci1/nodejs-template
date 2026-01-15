const { verifyToken } = require('../utils/jwt');
const UserModel = require('../models/UserModel');

exports.protect = async (req, res, next) => {
    try {
        let token;
        if (
            req.headers.authorization &&
            req.headers.authorization.startsWith('Bearer')
        ) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return next(new Error('You are not logged in! Please log in to get access.'));
        }

        const decoded = verifyToken(token);

        const currentUser = await UserModel.findById(decoded.id);
        if (!currentUser) {
            return next(
                new Error('The user belonging to this token no longer does exist.')
            );
        }

        req.user = currentUser;
        next();
    } catch (err) {
        next(new Error('Invalid token or authorization failed.'));
    }
};
