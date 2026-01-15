
module.exports = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Something went wrong';

    console.error(`[Error] ${status} - ${message}`);
    if (err.stack) {
        console.error(err.stack);
    }

    res.status(status).json({
        success: false,
        status,
        message,
    });
};