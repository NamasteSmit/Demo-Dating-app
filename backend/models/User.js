const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  phone: { type: String, unique: true, sparse: true },
  email: { type: String, unique: true, sparse: true },
  name: String,

  pronouns: [String],
  identities: [String],
  interests: [String],
  intentions: [String],
  bio: String,
  photos: [{ url: String, verified: Boolean, isPrimary: Boolean, isSelfie: Boolean }],
  age: Number,
  city: String,
location: {
  type: {
    type: String,
    enum: ["Point"],
    default: "Point",
  },
  coordinates: {
    type: [Number], // [longitude, latitude]
    default: [0, 0],
  },
},
likedUsers: [
  { type: Schema.Types.ObjectId, ref: "User" }
],

passedUsers: [
  { type: Schema.Types.ObjectId, ref: "User" }
],
  // SELFIE VERIFICATION
  selfieVerification: {
    photoUrl: String,
    photos: [{ url: String }],
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
    uploadedAt: Date,
    verifiedAt: Date,
    verifiedBy: String, // admin user ID
  },

  // NEW PRIVACY FIELDS  
  privacy: {
    cityOnly: { type: Boolean, default: true },
    hideAge: { type: Boolean, default: false },
    hideDistance: { type: Boolean, default: false },
    verifiedOnly: { type: Boolean, default: true },
     showOnlineStatus: { type: Boolean, default: true },
  showReadReceipts: { type: Boolean, default: true },
  profileVisibility: { type: Boolean, default: true },
  allowMatching: { type: Boolean, default: true },
  locationSharing: { type: Boolean, default: false },
  pushNotifications: { type: Boolean, default: true },
  },

  verified: { type: Boolean, default: false },
  isPremium: { type: Boolean, default: false },
 isOnline: { type: Boolean, default: false },
  lastActive: { type: Date, default: Date.now },
  isAdmin: { type: Boolean, default: false },
dailySwipeCount: { type: Number, default: 0 },
lastSwipeDate: { type: Date },
  // NEW: phone verification flag
  isPhoneVerified: { type: Boolean, default: false },
}, { timestamps: true });


userSchema.index({ location: '2dsphere' });

module.exports = model('User', userSchema);