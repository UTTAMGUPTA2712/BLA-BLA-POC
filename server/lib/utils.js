var jwt = require('jsonwebtoken');

exports.generate_token = async (data) => {
    return jwt.sign(data, process.env.JWT_SECRET);
}

exports.verify_token = async (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
}