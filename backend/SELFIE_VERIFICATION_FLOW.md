# Selfie Verification Flow - Complete Setup

## 🔄 Complete Flow

### **Frontend: User captures selfie**
1. User clicks "Capture" on selfieLivenessScreen
2. Camera takes photo
3. Photo sent to `/api/users/verify-live-selfie` (POST)
4. On success: Navigate to verification pending screen

### **Backend: Selfie stored & marked pending**
1. Multer saves selfie image to `Backend/uploads/selfies/`
2. User document updated with:
   ```javascript
   selfieVerification: {
     photoUrl: "/uploads/selfies/[filename]",
     status: "pending",  // <-- PENDING APPROVAL
     uploadedAt: Date,
     verifiedAt: null,
     verifiedBy: null
   }
   ```
3. Response: `{ success: true, message: "Verification pending admin approval" }`

### **Admin Panel: Admin reviews & approves**
1. Admin views pending verifications: `GET /api/admin/pending-verifications`
2. Admin sees list of users with pending selfies
3. Admin approves or rejects: `PUT /api/admin/verify-selfie/:userId`
   ```javascript
   {
     "approved": true  // or false to reject
   }
   ```
4. If approved:
   - User's `verified` flag set to `true`
   - `selfieVerification.status` = "approved"
   - `selfieVerification.verifiedAt` = timestamp
   - `selfieVerification.verifiedBy` = admin ID

### **Frontend: User checks status**
- User can call `GET /api/admin/user-verification/:userId`
- Check if `status === "approved"`
- If approved: Allow full profile access
- If pending: Show "Waiting for admin verification"
- If rejected: Show "Please retake selfie"

---

## 📁 Database Schema Updates

### User Model (`models/User.js`)
```javascript
selfieVerification: {
  photoUrl: String,
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  uploadedAt: Date,
  verifiedAt: Date,
  verifiedBy: String, // admin user ID
}
```

---

## 🔌 API Endpoints

### **User Endpoints**
```
POST /api/users/verify-live-selfie
- Body: FormData with "selfie" image field
- Response: { success: true, message: "Verification pending admin approval" }
- Stores selfie to: /uploads/selfies/[filename]
```

### **Admin Endpoints**
```
GET /api/admin/pending-verifications
- Returns: { users: [{ name, selfieVerification, phone, email }] }
- Purpose: Show admin list of pending verifications

PUT /api/admin/verify-selfie/:userId
- Body: { approved: true/false }
- Response: { success: true, message: "Selfie approved", user }
- Updates user verified status

GET /api/admin/user-verification/:userId
- Returns: { name, verified, selfieVerification }
- Purpose: Check verification status
```

---

## 📝 Frontend Integration

### Show Verification Pending Screen
```tsx
// In selfieLivenessScreen.tsx after successful upload
if (response.data.success) {
  router.replace("/onboarding/verificationPendingScreen");
}
```

### Check Verification Status
```tsx
// In getProfile or periodic check
const checkVerificationStatus = async () => {
  const response = await api.get(`/admin/user-verification/${userId}`);
  if (response.data.selfieVerification.status === "approved") {
    // Continue with app
    router.replace("/onboarding/preferencesScreen");
  }
};
```

---

## 🗂️ File Structure

```
Backend/
├── models/
│   └── User.js  (✅ UPDATED - added selfieVerification field)
├── controllers/
│   ├── user.controller.js  (✅ UPDATED - verifySelfieLive saves to disk)
│   └── admin.controller.js  (✅ NEW - approval/rejection logic)
├── middleware/
│   └── upload.middleware.js  (✅ UPDATED - diskStorage for selfies)
├── routes/
│   └── admin.js  (✅ NEW - admin verification routes)
├── server.js  (✅ UPDATED - added admin routes)
└── uploads/
    ├── selfies/  (✅ NEW - stores selfie images)
    └── users/    (existing)
```

---

## ✅ Testing Checklist

- [ ] User uploads selfie → Saved to `/uploads/selfies/`
- [ ] User document updated with pending status
- [ ] Admin can view pending verifications
- [ ] Admin can approve selfie
- [ ] User's `verified` flag changes to `true`
- [ ] Frontend checks status and allows access
- [ ] Admin can reject and user can retry

---

## 🔒 Security Notes (TODO)

1. **Add admin role check** in middleware before admin endpoints
2. **Verify file ownership** - don't let users approve their own selfies
3. **Add image validation** - detect if image is actually a face
4. **Rate limit** selfie uploads per user
5. **Audit log** - track all verifications and who approved them

---

## 🚀 Next Steps

1. Test the complete flow end-to-end
2. Build admin panel UI to review/approve selfies
3. Add automatic face detection (AWS Rekognition, Google Vision, or face-api.js)
4. Implement rejection reasons
5. Add notification when selfie is approved/rejected
