// import mongoose from 'mongoose';

// const connectDB = async () => {
//   try {
//     const conn = await mongoose.connect(process.env.MONGODB_URI, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//     });

//     console.log(`MongoDB Connected: ${conn.connection.host}`);

//     // Create initial admin user if doesn't exist
//     await createInitialAdmin();
//   } catch (error) {
//     console.error('Database connection error:', error);
//     process.exit(1);
//   }
// };

// const createInitialAdmin = async () => {
//   try {
//     // Dynamically import User model to avoid circular dependencies
//     const User = (await import('../models/User.js')).default;

//     const adminExists = await User.findOne({ 
//       email: 'admin@vendorsync.com',
//       role: 'admin'
//     });

//     if (!adminExists) {
//       // Hash password before saving
//       const bcrypt = await import('bcryptjs');
//       const hashedPassword = await bcrypt.default.hash('admin123456', 10);

//       await User.create({
//         name: 'System Administrator',
//         email: 'admin@vendorsync.com',
//         password: hashedPassword,
//         role: 'admin',
//         isApproved: true, // Assuming you have this field in user schema
//       });
//       console.log('Initial admin user created: admin@vendorsync.com / admin123456');
//     }
//   } catch (error) {
//     console.error('Error creating initial admin:', error);
//   }
// };

// export default connectDB;
// ``














import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    // await mongoose.connect(process.env.MONGO_URI);
 
// console.log("MONGO_URI =", process.env.MONGO_URI);
// console.log("DB ENV CHECK:", process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);

    // Create initial admin user if doesn't exist
    await createInitialAdmin();
  } catch (error) {
    console.error('Database connection error:', error);
    process.exit(1);
  }
};

const createInitialAdmin = async () => {
  try {
    // Dynamically import User model to avoid circular dependencies
    const User = (await import('../models/User.js')).default;
    const bcrypt = await import('bcryptjs');

    const adminExists = await User.findOne({
      email: 'admin@vendorsync.com',
      role: 'admin',
    });

    if (!adminExists) {
      const hashedPassword = await bcrypt.default.hash('admin123456', 10);

      await User.create({
        name: 'System Administrator',
        email: 'admin@vendorsync.com',
        password: hashedPassword,
        // role: 'admin',
        isApproved: true, // Optional, if your schema has this field
      });

      console.log('Initial admin user created: admin@vendorsync.com / admin123456');
    }
  } catch (error) {
    console.error('Error creating initial admin:', error);
  }
};

export default connectDB;
