const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Default admin credentials to create
const email = 'admin@portfolio.com';
const password = 'admin'; 

const AdminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
});

const Admin = mongoose.model('Admin', AdminSchema);

async function createAdmin() {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB...');

    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      console.log(`Admin account (${email}) already exists!`);
      process.exit(0);
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    await Admin.create({ email, passwordHash });
    console.log('==================================================');
    console.log('✅ Admin account successfully created!');
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log('You can now log in at http://localhost:5173/admin/login');
    console.log('==================================================');
    process.exit(0);
  } catch (error) {
    console.error('Error creating admin:', error.message);
    console.log('\nMake sure MongoDB is running locally on port 27017!');
    process.exit(1);
  }
}

createAdmin();
