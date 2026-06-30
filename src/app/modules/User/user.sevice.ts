import mongoose from "mongoose";
import * as bcrypt from 'bcryptjs';
import { fileUploader } from "../../../helpers/fileUploader";
import { Request } from "express";
import { IPaginationOptions } from "../../interfaces/pagination";
import { paginationHelper } from "../../../helpers/paginationHelper";
import { userSearchAbleFields } from "./user.constant";
import { IAuthUser } from "../../interfaces/common";
import config from "../../../config";

import { User } from './user.model';
import { Admin } from '../Admin/admin.model';
import { Doctor } from '../Doctor/doctor.model';
import { Patient } from '../Patient/patient.model';
import { UserRole, UserStatus } from './user.interface';

const createAdmin = async (req: Request) => {

    const file = req.file;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.admin.profilePhoto = uploadToCloudinary?.secure_url
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, Number(config.salt_round))

    const userData = {
        email: req.body.admin.email,
        password: hashedPassword,
        role: UserRole.ADMIN
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const createdUser = await User.create([userData], { session });
        req.body.admin.user = createdUser[0]._id;
        const createdAdminData = await Admin.create([req.body.admin], { session });
        
        await session.commitTransaction();
        session.endSession();
        return createdAdminData[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const createDoctor = async (req: Request) => {

    const file = req.file;

    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.doctor.profilePhoto = uploadToCloudinary?.secure_url
    }
    const hashedPassword: string = await bcrypt.hash(req.body.password, Number(config.salt_round))

    const userData = {
        email: req.body.doctor.email,
        password: hashedPassword,
        role: UserRole.DOCTOR
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const createdUser = await User.create([userData], { session });
        req.body.doctor.user = createdUser[0]._id;
        const createdDoctorData = await Doctor.create([req.body.doctor], { session });

        await session.commitTransaction();
        session.endSession();
        return createdDoctorData[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const createPatient = async (req: Request) => {
    const file = req.file;

    if (file) {
        const uploadedProfileImage = await fileUploader.uploadToCloudinary(file);
        req.body.patient.profilePhoto = uploadedProfileImage?.secure_url;
    }

    const hashedPassword: string = await bcrypt.hash(req.body.password, Number(config.salt_round))

    const userData = {
        email: req.body.patient.email,
        password: hashedPassword,
        role: UserRole.PATIENT
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    try {
        const createdUser = await User.create([userData], { session });
        req.body.patient.user = createdUser[0]._id;
        const createdPatientData = await Patient.create([req.body.patient], { session });

        await session.commitTransaction();
        session.endSession();
        return createdPatientData[0];
    } catch (error) {
        await session.abortTransaction();
        session.endSession();
        throw error;
    }
};

const getAllFromDB = async (params: any, options: IPaginationOptions) => {
    const { page, limit, skip } = paginationHelper.calculatePagination(options);
    const { searchTerm, ...filterData } = params;

    const andConditions: any[] = [];

    if (searchTerm) {
        andConditions.push({
            $or: userSearchAbleFields.map(field => ({
                [field]: {
                    $regex: searchTerm,
                    $options: 'i'
                }
            }))
        });
    }

    if (Object.keys(filterData).length > 0) {
        andConditions.push({
            $and: Object.keys(filterData).map(key => ({
                [key]: (filterData as any)[key]
            }))
        });
    }

    const whereConditions = andConditions.length > 0 ? { $and: andConditions } : {};

    const sortObject: any = {};
    if (options.sortBy && options.sortOrder) {
        sortObject[options.sortBy] = options.sortOrder === 'asc' ? 1 : -1;
    } else {
        sortObject['createdAt'] = -1;
    }

    const result = await User.find(whereConditions)
        .sort(sortObject)
        .skip(skip)
        .limit(limit)
        .select('-password');

    const total = await User.countDocuments(whereConditions);

    return {
        meta: {
            page,
            limit,
            total
        },
        data: result
    };
};

const changeProfileStatus = async (id: string, status: UserStatus) => {
    const userData = await User.findById(id);
    if (!userData) throw new Error("User not found!");

    const updateUserStatus = await User.findByIdAndUpdate(
        id,
        { status },
        { new: true }
    );

    return updateUserStatus;
};

const getMyProfile = async (user: IAuthUser) => {

    const userInfo = await User.findOne({
        email: user?.email,
        status: UserStatus.ACTIVE
    }).select('-password').lean();

    if (!userInfo) throw new Error("User not found!");

    let profileInfo: any;

    if (userInfo.role === UserRole.SUPER_ADMIN || userInfo.role === UserRole.ADMIN) {
        profileInfo = await Admin.findOne({ email: userInfo.email }).lean();
    } else if (userInfo.role === UserRole.DOCTOR) {
        profileInfo = await Doctor.findOne({ email: userInfo.email }).lean();
    } else if (userInfo.role === UserRole.PATIENT) {
        profileInfo = await Patient.findOne({ email: userInfo.email }).lean();
    }

    return { ...userInfo, ...profileInfo };
};


const updateMyProfie = async (user: IAuthUser, req: Request) => {
    const userInfo = await User.findOne({
        email: user?.email,
        status: UserStatus.ACTIVE
    });
    if (!userInfo) throw new Error("User not found!");

    const file = req.file;
    if (file) {
        const uploadToCloudinary = await fileUploader.uploadToCloudinary(file);
        req.body.profilePhoto = uploadToCloudinary?.secure_url;
    }

    let profileInfo: any;

    if (userInfo.role === UserRole.SUPER_ADMIN || userInfo.role === UserRole.ADMIN) {
        profileInfo = await Admin.findOneAndUpdate(
            { email: userInfo.email },
            req.body,
            { new: true }
        );
    } else if (userInfo.role === UserRole.DOCTOR) {
        profileInfo = await Doctor.findOneAndUpdate(
            { email: userInfo.email },
            req.body,
            { new: true }
        );
    } else if (userInfo.role === UserRole.PATIENT) {
        profileInfo = await Patient.findOneAndUpdate(
            { email: userInfo.email },
            req.body,
            { new: true }
        );
    }

    return profileInfo;
}

export const userService = {
    createAdmin,
    createDoctor,
    createPatient,
    getAllFromDB,
    changeProfileStatus,
    getMyProfile,
    updateMyProfie
}