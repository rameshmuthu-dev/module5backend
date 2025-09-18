const jwt = require("jsonwebtoken");
const User = require("../model/UserModel");
const jwt_key = process.env.JWT_SECRET || "your_jwt_secret_here";

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer")) {
        return res.status(401).json({ success: false, message: " unAuthorized, token missing" })
    }
    const token = authHeader.split(' ')[1];
    //verify & attach user object

    try {
        const payload = jwt.verify(token, jwt_key);
        const user = await User.findById(payload.userId).select('-password');
        if (!user) {
            return res.status(401).json({ success: false, message: "user not found" });

        }
        req.user = { userId: user._id, email: user.email };
        next();

    } catch (err) {
        console.error("jwt verification failed", err);
        res.status(401).json({ message: "Token Invalid or expired" })
    }
}
module.exports = authMiddleware;