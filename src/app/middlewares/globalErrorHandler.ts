import { NextFunction, Request, Response } from "express"
import httpStatus from "http-status"
import mongoose from "mongoose"

const globalErrorHandler = (err: any, req: Request, res: Response, next: NextFunction) => {

    let statusCode: number = httpStatus.INTERNAL_SERVER_ERROR;
    let success = false;
    let message = err.message || "Something went wrong!";
    let error = err;

    if (err instanceof mongoose.Error.ValidationError) {
        message = 'Validation Error';
        error = Object.values(err.errors).map(e => e.message);
        statusCode = httpStatus.BAD_REQUEST;
    }
    else if (err instanceof mongoose.Error.CastError) {
        message = `Invalid ${err.path}: ${err.value}`;
        error = err.message;
        statusCode = httpStatus.BAD_REQUEST;
    }
    else if (err.code === 11000) {
        // MongoDB duplicate key error
        message = "Duplicate Key error";
        error = err.keyValue;
        statusCode = httpStatus.CONFLICT;
    }

    res.status(statusCode).json({
        success,
        message,
        error
    })
};

export default globalErrorHandler;