// Run with: npm run seed
// Populates question banks and creates a default admin account.
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const connectDB = require("../config/db");

const User = require("../models/User");
const InterviewQuestion = require("../models/InterviewQuestion");
const CodingQuestion = require("../models/CodingQuestion");

const hrQuestions = require("./data/hrQuestions");
const technicalQuestions = require("./data/technicalQuestions");
const companyQuestions = require("./data/companyQuestions");
const codingQuestions = require("./data/codingQuestions");

const seed = async () => {
  await connectDB();

  console.log("Clearing existing question banks...");
  await InterviewQuestion.deleteMany({});
  await CodingQuestion.deleteMany({});

  console.log("Seeding interview questions...");
  await InterviewQuestion.insertMany([
    ...hrQuestions,
    ...technicalQuestions,
    ...companyQuestions,
  ]);

  console.log("Seeding coding questions...");
  await CodingQuestion.insertMany(codingQuestions);

  console.log("Ensuring a default admin account exists...");
  const adminEmail = "admin@placementprep.com";
  const existingAdmin = await User.findOne({ email: adminEmail });

  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash("Admin@123", 10);
    await User.create({
      name: "Admin",
      email: adminEmail,
      passwordHash,
      role: "admin",
    });
    console.log(`Admin created -> email: ${adminEmail} | password: Admin@123`);
  } else {
    console.log("Admin account already exists, skipping.");
  }

  console.log("Seeding complete.");
  await mongoose.disconnect();
  process.exit(0);
};

seed().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
