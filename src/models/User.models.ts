// // // src/models/User.ts
// // import mongoose, { Document, Schema } from "mongoose";

// // export interface IUser extends Document {
// //   email?: string;
// //   passwordHash?: string;
// //   walletAddress?: string;
// //   nonce?: string;
// //   token?: number;
// //   lastSpinAt?: Date;
// //   createdAt: Date;
// //   updatedAt: Date;
// //   telegramId: number;
// //   telegramFirstName?: string;
// //   telegramLastName?: string;
// //   telegramUsername?: string;
// //   walletConnected: boolean;

// //   telegramPhotoUrl?: string;

// // }

// // const UserSchema = new Schema<IUser>(
// //   {
// //     email: { type: String, unique: true, sparse: true },
// //     passwordHash: { type: String },
// //     walletAddress: { type: String, unique: true, sparse: true },
// //     nonce: { type: String },
// //     token: { type: Number, default: 0 },
// //     lastSpinAt: { type: Date, default: null },
// //     telegramId: { type: Number, required: true, unique: true },
// //     telegramFirstName: { type: String },
// //     telegramLastName: { type: String },
// //     telegramUsername: { type: String },
// //     telegramPhotoUrl: { type: String },
// //     walletConnected: { type: Boolean, default: false },
// //   },
// //   { timestamps: true }
// // );

// // export const User = mongoose.model<IUser>("newuser", UserSchema);

// // src/models/User.ts
// // // src/models/User.ts
// // import mongoose, { Document, Schema } from "mongoose";

// // export interface IUser extends Document {
// //   email?: string;
// //   passwordHash?: string;
// //   walletAddress?: string;
// //   nonce?: string;
// //   token?: number;
// //   lastSpinAt?: Date;
// //   createdAt: Date;
// //   updatedAt: Date;
// //   telegramId: number;
// //   telegramFirstName?: string;
// //   telegramLastName?: string;
// //   telegramUsername?: string;
// //   walletConnected: boolean;

// //   telegramPhotoUrl?: string;
// // }

// // const UserSchema = new Schema<IUser>(
// //   {
// //     email: { type: String, unique: true, sparse: true },
// //     passwordHash: { type: String },
// //     walletAddress: { type: String, unique: true, sparse: true },
// //     nonce: { type: String },
// //     token: { type: Number, default: 0 },
// //     lastSpinAt: { type: Date, default: null },
// //     telegramId: { type: Number, required: true, unique: true },
// //     telegramFirstName: { type: String },
// //     telegramLastName: { type: String },
// //     telegramUsername: { type: String },
// //     telegramPhotoUrl: { type: String },
// //     walletConnected: { type: Boolean, default: false },
// //   },
// //   { timestamps: true }
// // );

// // export const User = mongoose.model<IUser>("newuser", UserSchema);

// // src/models/User.ts
// import mongoose, { Document, Schema } from "mongoose";

// export interface IUser extends Document {
//   email?: string;
//   passwordHash?: string;
//   walletAddress?: string;
//   nonce?: string;
//   lastSpinAt?: Date;
//   createdAt: Date;
//   updatedAt: Date;
//   telegramFirstName?: string;
//   telegramLastName?: string;
//   telegramUsername?: string;
//   walletConnected: boolean;
//   telegramPhotoUrl?: string;

//   // Fixed interface - use TypeScript types, not Mongoose schema syntax
//   telegramId: number;
//   username?: string;
//   referredBy: mongoose.Types.ObjectId | null;  // not optional, can be null
//   referredUsers: {
//     push(_id: unknown): unknown;
//     type: [{ type: Schema.Types.ObjectId, ref: "newuser" }],
//     default: [],
//   };

//   referralUsed: boolean;
//   token: number;
//   referralCount: number;
// }

// const UserSchema = new Schema<IUser>(
//   {
//     email: { type: String, unique: true, sparse: true },
//     passwordHash: { type: String },
//     walletAddress: { type: String, unique: true, sparse: true },
//     nonce: { type: String },
//     token: { type: Number, default: 0 },
//     lastSpinAt: { type: Date, default: null },
//     telegramId: { type: Number, required: true, unique: true },
//     telegramFirstName: { type: String },
//     telegramLastName: { type: String },
//     telegramUsername: { type: String },
//     telegramPhotoUrl: { type: String },
//     walletConnected: { type: Boolean, default: false },

//     // Schema definitions use Mongoose syntax
//     username: { type: String },
//     referredUsers: [{ type: Schema.Types.ObjectId, ref: "newuser", default: [] }],
//     referredBy: { type: Schema.Types.ObjectId, ref: "newuser", default: null },
//     referralUsed: { type: Boolean, default: false },
//     referralCount: { type: Number, default: 0 },
//   },
//   { timestamps: true }
// );

// export const User = mongoose.model<IUser>("newuser", UserSchema);

// src/models/User.ts

import mongoose, { Document, Schema } from "mongoose";

// The TypeScript interface for type-safety in your code
export interface IUser extends Document {
  email?: string;
  passwordHash?: string;
  username?: string;
  telegramId?: number;
  telegramFirstName?: string;
  telegramLastName?: string;
  telegramUsername?: string;
  telegramPhotoUrl?: string;
  walletAddress?: string;
  walletConnected: boolean;
  
  // Referral System Fields
  token: number;
  referralUsed: boolean;
  referralCount: number;
  nonce?: string;
  referredBy?: mongoose.Types.ObjectId;
  referredUsers: mongoose.Types.ObjectId[];

  // Timestamps managed by Mongoose
  createdAt: Date;
  updatedAt: Date;
  lastSpinAt?: Date;  
}

// The Mongoose schema that maps to your MongoDB collection
const UserSchema = new Schema<IUser>(
  {
    email: { type: String, unique: true, sparse: true, lowercase: true },
    passwordHash: { type: String },
    username: { type: String },
    telegramId: { type: Number, unique: true, sparse: true },
    telegramFirstName: { type: String },
    telegramLastName: { type: String },
    telegramUsername: { type: String },
    telegramPhotoUrl: { type: String },
    walletAddress: { type: String, unique: true, sparse: true, lowercase: true },
    walletConnected: { type: Boolean, default: false },
    lastSpinAt: { type: Date, default: null }, 

    // --- All Referral System fields defined here ---
    token: { 
      type: Number, 
      default: 0 
    },
    referralUsed: { 
      type: Boolean, 
      default: false 
    },
    referralCount: { 
      type: Number, 
      default: 0 
    },
    referredBy: {
      type: Schema.Types.ObjectId,
      ref: 'User', // This creates a link to another document in the 'User' collection
      default: null,
    },
    referredUsers: [{
      type: Schema.Types.ObjectId,
      ref: 'User', // Each item in this array is a link to a User document
    }],
  },
  // This option automatically adds `createdAt` and `updatedAt` fields
  { timestamps: true }
);

// The name 'User' is how you'll refer to this model elsewhere.
export const User = mongoose.model<IUser>("User", UserSchema);