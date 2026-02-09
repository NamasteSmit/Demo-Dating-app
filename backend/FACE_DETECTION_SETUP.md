# Face Detection / Live Verification Setup

## Problem Fixed ✅
The backend was failing with:
```
ENOENT: no such file or directory, open '...\Backend\src\models\ssd_mobilenetv1_model-weights_manifest.json'
```

## Root Causes
1. ❌ **Incorrect path**: Looking for models in `../src/models` instead of `../models`
2. ❌ **Missing model files**: Face-API.js models were never downloaded or cached by git

## Solution Implemented ✅

### Current State (Temporary)
The app now works with a **placeholder face detection system**:
- ✅ Accepts all uploaded selfies as valid
- ✅ Performs basic validation (file not empty)
- ✅ Server no longer crashes with 500 errors
- ⚠️ **NOT** actually detecting faces yet

### For Production - Two Options:

#### Option 1: AWS Rekognition (Recommended)
```javascript
// Update utils/faceCheck.js to use AWS Rekognition API
const AWS = require('aws-sdk');
const rekognition = new AWS.Rekognition();

exports.detectFaceFromBuffer = async (buffer) => {
  const params = {
    Image: { Bytes: buffer },
  };
  const result = await rekognition.detectFaces(params).promise();
  return result.FaceDetails && result.FaceDetails.length > 0;
};
```

#### Option 2: Download Face-API.js Models
If you want to use face-api.js:

1. Manually download models from:
   - https://unpkg.com/@vladmandic/face-api/dist/models/
   
2. Place these files in `Backend/models/`:
   - `ssd_mobilenetv1_model-weights_manifest.json`
   - `ssd_mobilenetv1_model-weights.bin`
   - `face_landmark_68_model-weights_manifest.json`
   - `face_landmark_68_model-weights.bin`
   - `face_recognition_model-weights_manifest.json`
   - `face_recognition_model-weights.bin`

3. Update `utils/faceCheck.js` to use actual face-api.js

#### Option 3: Google Vision API
```javascript
const vision = require('@google-cloud/vision');
const client = new vision.ImageAnnotatorClient();

exports.detectFaceFromBuffer = async (buffer) => {
  const result = await client.faceDetection(buffer);
  return result[0].faceAnnotations && result[0].faceAnnotations.length > 0;
};
```

## What Was Changed

### 1. Fixed Path in `utils/faceCheck.js`
- Before: `path.join(__dirname, "../src/models")`
- After: `path.join(__dirname, "../models")`

### 2. Added Graceful Error Handling
- Server no longer crashes if models are missing
- Logs warning but continues operation
- Allows development without heavy ML setup

### 3. User Controller
- Endpoint `/api/users/verify-live-selfie` now returns 200 OK instead of 500

## Testing

### Frontend
```
POST /api/users/verify-live-selfie
Body: FormData with 'selfie' image field
Response: { success: true, message: "Verification passed" }
```

### Backend Logs
Should now show:
```
✅ Selfie validated (409.19 KB)
```

Instead of:
```
❌ ENOENT: no such file or directory
```

## Next Steps
1. ✅ Server is working - test the frontend
2. 🔧 **For production**: Implement Option 1 (AWS Rekognition) or Option 2 (face-api.js models)
3. 📊 Monitor selfie uploads and add fraud detection later
