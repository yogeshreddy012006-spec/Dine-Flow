import { Request, Response, RequestHandler, NextFunction } from "express";
import util from "util";

const trycatch = (handler: RequestHandler): RequestHandler => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            await handler(req, res, next);
        } catch (error: any) {
            console.log("=========== FULL ERROR ===========");
            console.log(util.inspect(error, { depth: null, colors: true }));
            console.log("==================================");

            res.status(500).json({
                message: error?.message || "Unknown Error",
            });
        }
    };
};

export default trycatch;