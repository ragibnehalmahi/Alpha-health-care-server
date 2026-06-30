import { Document, Types } from 'mongoose';

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE'
}

export enum BloodGroup {
  A_POSITIVE = 'A_POSITIVE',
  B_POSITIVE = 'B_POSITIVE',
  O_POSITIVE = 'O_POSITIVE',
  AB_POSITIVE = 'AB_POSITIVE',
  A_NEGATIVE = 'A_NEGATIVE',
  B_NEGATIVE = 'B_NEGATIVE',
  O_NEGATIVE = 'O_NEGATIVE',
  AB_NEGATIVE = 'AB_NEGATIVE'
}

export enum MaritalStatus {
  MARRIED = 'MARRIED',
  UNMARRIED = 'UNMARRIED'
}

export type IPatientFilterRequest = {
  searchTerm?: string | undefined;
  email?: string | undefined;
  contactNo?: string | undefined;
};

export interface IMedicalReport extends Document {
  reportName: string;
  reportLink: string;
}

export interface IPatientHealthData {
  gender: Gender;
  dateOfBirth: string
  bloodGroup: BloodGroup
  hasAllergies?: boolean
  hasDiabetes?: boolean
  height: string
  weight: string
  smokingStatus?: boolean
  dietaryPreferences?: string
  pregnancyStatus?: boolean
  mentalHealthHistory?: string
  immunizationStatus?: string
  hasPastSurgeries?: boolean
  recentAnxiety?: boolean
  recentDepression?: boolean
  maritalStatus?: MaritalStatus
}

export type IPatientUpdate = {
  name: string
  contactNumber: string
  address: string;
  patientHealthData: IPatientHealthData,
  medicalReport: IMedicalReport
}

export interface IPatient extends Document {
  email: string;
  name: string;
  profilePhoto?: string;
  contactNumber?: string;
  address?: string;
  isDeleted: boolean;
  user: Types.ObjectId;
  patientHealthData?: IPatientHealthData;
  medicalReport: Types.DocumentArray<IMedicalReport>;
  createdAt?: Date;
  updatedAt?: Date;
}