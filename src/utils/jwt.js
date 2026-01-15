const jwt = require('jsonwebtoken');

const signToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET || 'secret_dev', {
        expiresIn: process.env.JWT_EXPIRES_IN || '90d'
    });
};

const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET || 'secret_dev');
};

module.exports = { signToken, verifyToken };
