// import multer from 'multer';
// import path from 'path';
// import fs from 'fs';

// // Ensure upload directories exist
// const ensureUploadDirs = () => {
//   const dirs = [
//     'uploads',
//     'uploads/profiles',
//     'uploads/products',
//     'uploads/documents',
//     'uploads/licenses'
//   ];

//   dirs.forEach(dir => {
//     if (!fs.existsSync(dir)) {
//       fs.mkdirSync(dir, { recursive: true });
//     }
//   });
// };

// // Initialize upload directories
// ensureUploadDirs();

// // Configure storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     let uploadPath = 'uploads/';

//     // Determine upload path based on field name or route
//     if (file.fieldname === 'profileImage') {
//       uploadPath += 'profiles/';
//     } else if (file.fieldname === 'productImages') {
//       uploadPath += 'products/';
//     } else if (file.fieldname === 'businessLicense') {
//       uploadPath += 'licenses/';
//     } else if (file.fieldname === 'document') {
//       uploadPath += 'documents/';
//     } else {
//       uploadPath += 'misc/';
//     }

//     // Ensure directory exists
//     if (!fs.existsSync(uploadPath)) {
//       fs.mkdirSync(uploadPath, { recursive: true });
//     }

//     cb(null, uploadPath);
//   },
//   filename: (req, file, cb) => {
//     // Generate unique filename
//     const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
//     const ext = path.extname(file.originalname);
//     const baseName = path.basename(file.originalname, ext);
//     cb(null, `${baseName}-${uniqueSuffix}${ext}`);
//   }
// });

// // File filter function
// const fileFilter = (req, file, cb) => {
//   // Define allowed file types
//   const allowedTypes = {
//     image: /\.(jpg|jpeg|png|gif|webp)$/i,
//     document: /\.(pdf|doc|docx|jpg|jpeg|png)$/i,
//     any: /\.(jpg|jpeg|png|gif|webp|pdf|doc|docx)$/i
//   };

//   let pattern = allowedTypes.any; // default

//   // Set pattern based on field name
//   if (file.fieldname === 'profileImage' || file.fieldname === 'productImages') {
//     pattern = allowedTypes.image;
//   } else if (file.fieldname === 'document' || file.fieldname === 'businessLicense') {
//     pattern = allowedTypes.document;
//   }

//   if (pattern.test(file.originalname)) {
//     cb(null, true);
//   } else {
//     cb(new Error(`Invalid file type. Only ${pattern.source} files are allowed.`), false);
//   }
// };

// // Create multer instances
// const createMulterInstance = (options = {}) => {
//   return multer({
//     storage,
//     limits: {
//       fileSize: options.maxSize || 5 * 1024 * 1024, // 5MB default
//       files: options.maxFiles || 10
//     },
//     fileFilter: options.fileFilter || fileFilter
//   });
// };

// // Predefined upload instances
// export const uploadSingle = (fieldName, options = {}) => {
//   return createMulterInstance(options).single(fieldName);
// };

// export const uploadMultiple = (fieldName, maxCount = 5, options = {}) => {
//   return createMulterInstance(options).array(fieldName, maxCount);
// };

// export const uploadFields = (fields, options = {}) => {
//   return createMulterInstance(options).fields(fields);
// };

// // Specific upload configurations
// export const uploadProfileImage = uploadSingle('profileImage', {
//   maxSize: 2 * 1024 * 1024, // 2MB
//   fileFilter: (req, file, cb) => {
//     if (/\.(jpg|jpeg|png|gif)$/i.test(file.originalname)) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only image files (jpg, jpeg, png, gif) are allowed for profile pictures.'), false);
//     }
//   }
// });

// export const uploadProductImages = uploadMultiple('productImages', 5, {
//   maxSize: 3 * 1024 * 1024, // 3MB per file
//   fileFilter: (req, file, cb) => {
//     if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file.originalname)) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only image files are allowed for product images.'), false);
//     }
//   }
// });

// export const uploadDocument = uploadSingle('document', {
//   maxSize: 10 * 1024 * 1024, // 10MB
//   fileFilter: (req, file, cb) => {
//     if (/\.(pdf|doc|docx|jpg|jpeg|png)$/i.test(file.originalname)) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed for documents.'), false);
//     }
//   }
// });

// export const uploadBusinessLicense = uploadSingle('businessLicense', {
//   maxSize: 10 * 1024 * 1024, // 10MB
//   fileFilter: (req, file, cb) => {
//     if (/\.(pdf|doc|docx|jpg|jpeg|png)$/i.test(file.originalname)) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed for business license.'), false);
//     }
//   }
// });

// // Utility function to delete files
// export const deleteFile = (filePath) => {
//   try {
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//       console.log(`File deleted: ${filePath}`);
//     }
//   } catch (error) {
//     console.error(`Error deleting file ${filePath}:`, error);
//   }
// };

// // Utility function to delete multiple files
// export const deleteFiles = (filePaths) => {
//   filePaths.forEach(filePath => {
//     if (filePath) {
//       deleteFile(filePath);
//     }
//   });
// };

// // Clean up old files (can be used in a cron job)
// export const cleanupOldFiles = (directory, daysOld = 30) => {
//   const cutoffTime = Date.now() - (daysOld * 24 * 60 * 60 * 1000);

//   try {
//     const files = fs.readdirSync(directory);
    
//     files.forEach(file => {
//       const filePath = path.join(directory, file);
//       const stats = fs.statSync(filePath);
      
//       if (stats.mtime.getTime() < cutoffTime) {
//         fs.unlinkSync(filePath);
//         console.log(`Cleaned up old file: ${filePath}`);
//       }
//     });
//   } catch (error) {
//     console.error(`Error cleaning up directory ${directory}:`, error);
//   }
// };




















import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Define absolute root folder for uploads
const uploadRoot = path.resolve('uploads');

// Ensure upload directories exist
const ensureUploadDirs = () => {
  const dirs = [
    uploadRoot,
    path.join(uploadRoot, 'profiles'),
    path.join(uploadRoot, 'products'),
    path.join(uploadRoot, 'documents'),
    path.join(uploadRoot, 'licenses'),
    path.join(uploadRoot, 'misc')
  ];

  dirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
  });
};

// Initialize upload directories
ensureUploadDirs();

// Configure storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = uploadRoot;

    switch(file.fieldname) {
      case 'profileImage':
        uploadPath = path.join(uploadRoot, 'profiles');
        break;
      case 'productImages':
        uploadPath = path.join(uploadRoot, 'products');
        break;
      case 'businessLicense':
        uploadPath = path.join(uploadRoot, 'licenses');
        break;
      case 'document':
        uploadPath = path.join(uploadRoot, 'documents');
        break;
      default:
        uploadPath = path.join(uploadRoot, 'misc');
    }

    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }

    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1E9)}`;
    const ext = path.extname(file.originalname);
    const baseName = path.basename(file.originalname, ext).replace(/\s+/g, '_');
    cb(null, `${baseName}-${uniqueSuffix}${ext}`);
  }
});

// File filter function
const fileFilter = (req, file, cb) => {
  const allowedTypes = {
    image: /\.(jpg|jpeg|png|gif|webp)$/i,
    document: /\.(pdf|doc|docx|jpg|jpeg|png)$/i,
    any: /\.(jpg|jpeg|png|gif|pdf|doc|docx|webp)$/i
  };

  let pattern = allowedTypes.any;

  if (file.fieldname === 'profileImage' || file.fieldname === 'productImages') {
    pattern = allowedTypes.image;
  } else if (file.fieldname === 'businessLicense' || file.fieldname === 'document') {
    pattern = allowedTypes.document;
  }

  if (pattern.test(file.originalname)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type for ${file.fieldname}. Allowed types: ${pattern}`), false);
  }
};

// Creates a multer instance with specified options
const createMulterInstance = (options = {}) => {
  return multer({
    storage,
    limits: {
      fileSize: options.maxSize || 5 * 1024 * 1024, // Default 5MB
      files: options.maxFiles || 10
    },
    fileFilter: options.fileFilter || fileFilter
  });
};

// Single file uploads
export const uploadBusinessLicense = createMulterInstance({
  maxSize: 10 * 1024 * 1024, // 10MB
  fileFilter: (req, file, cb) => {
    const allowed = /\.(pdf|doc|docx|jpg|jpeg|png)$/i;
    if (allowed.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed for business license.'), false);
    }
  }
}).single('businessLicense');

export const uploadProfileImage = createMulterInstance({
  maxSize: 2 * 1024 * 1024, // 2MB
  fileFilter: (req, file, cb) => {
    if (/\.(jpg|jpeg|png|gif)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, JPEG, PNG, GIF files are allowed for profile images.'), false);
    }
  }
}).single('profileImage');

export const uploadProductImages = createMulterInstance({
  maxSize: 3 * 1024 * 1024, // 3MB per file
  fileFilter: (req, file, cb) => {
    if (/\.(jpg|jpeg|png|gif|webp)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only JPG, JPEG, PNG, GIF, WEBP files are allowed for product images.'), false);
    }
  }
}).array('productImages', 5);

export const uploadDocument = createMulterInstance({
  maxSize: 10 * 1024 * 1024, // 10MB
  fileFilter: (req, file, cb) => {
    if (/\.(pdf|doc|docx|jpg|jpeg|png)$/i.test(file.originalname)) {
      cb(null, true);
    } else {
      cb(new Error('Only PDF, DOC, DOCX, JPG, JPEG, PNG files are allowed for documents.'), false);
    }
  }
}).single('document');

// Utility to delete files - optional use
export const deleteFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      console.log(`Deleted file: ${filePath}`);
    }
  } catch (err) {
    console.error(`Error deleting file ${filePath}:`, err);
  }
};

// Utility to delete multiple files - optional
export const deleteFiles = (filePaths) => {
  filePaths.forEach(filePath => {
    if (filePath) deleteFile(filePath);
  });
};

// Cleanup old files - optional, can be run periodically
export const cleanupOldFiles = (directory, daysOld = 30) => {
  const cutoff = Date.now() - daysOld * 24 * 60 * 60 * 1000;
  try {
    const files = fs.readdirSync(directory);
    files.forEach(file => {
      const filePath = path.join(directory, file);
      const stats = fs.statSync(filePath);
      if (stats.mtime.getTime() < cutoff) {
        fs.unlinkSync(filePath);
        console.log(`Cleaned up old file: ${filePath}`);
      }
    });
  } catch (err) {
    console.error(`Error cleaning directory ${directory}:`, err);
  }
};
