import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";


interface JwtPayload {
    id: string;
    role: string;
}
export const protectGuard = (req: Request, res: Response, next: Function) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({
            status: false,
            message: "Unauthorized" 
        });
    }

    try {
        const token = authHeader.split(' ')[1];
        // try both env names for compatibility
        const secret = process.env.JWT_SECRET || process.env.JWT_SECRET_KEY;
        if (!secret) {
            console.error('No JWT secret configured in environment');
            return res.status(500).json({ status: false, message: 'Server configuration error' });
        }
        const decodedToken = jwt.verify(token, secret as string) as JwtPayload;

        (req as any).user = decodedToken;
        next();


    } catch (error) {
        // log a short preview of the token and the error for debugging (don't log secret)
        const tokenPreview = (authHeader && authHeader.split(' ')[1]) ? `${authHeader.split(' ')[1].slice(0,8)}...${authHeader.split(' ')[1].slice(-8)}` : 'none';
        console.error('JWT verify error. tokenPreview=', tokenPreview, 'error=', error);
        return res.status(401).json({
            status: false,
            message: "Unauthorized"  
        }); 
    }
};

//role based access control
export const roleGuard = (roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const userRole = (req as any).user?.role;
        if (!userRole || !roles.includes(userRole)) {
            return res.status(403).json({
                status: false,
                message: "Forbidden" 
            });
        }
        next();
    };
}
