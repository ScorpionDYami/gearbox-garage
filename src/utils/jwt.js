import jwt from "jsonwebtoken";

const generateToken = (user) => {
    const payload = {
        id_user: user.id_user,
        role: user.role
    };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });
    return token;
};

const generateRefreshToken = (user) => {
    const refreshToken = jwt.sign({ id_user: user.id_user }, process.env.JWT_REFRESH_SECRET, { expiresIn: "30d" });
    return refreshToken;
};

export { generateToken, generateRefreshToken };