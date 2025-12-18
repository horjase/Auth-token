// import jwt from "jsonwebtoken";
// import{ IUser } from "../models/user.model";


// const secretKey = process.env.JWT_SECRET || 'your_secret_key';
// const expiresIn = process.env.JWT_EXPIRES_IN || '1h';

// export const generateToken = (user: IUser): string => {
//    const payload = {
//        id: user._id,
//        email: user.email,
//        role: user.role
//    };
//    return jwt.sign(payload, secretKey, { expiresIn});
// };
