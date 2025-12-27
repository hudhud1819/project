require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/employee_requests', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const employees = [
  {
    name: 'Hannah',
    employeeId: 'EMP001',
    email: 'hannah@company.com',
    department: 'IT Department',
    position: 'Software Developer'
  },
  {
    name: 'Selam',
    employeeId: 'EMP002', 
    email: 'selam@company.com',
    department: 'Finance Department',
    position: 'Financial Analyst'
  },
  {
    name: 'Nahom',
    employeeId: 'EMP003',
    email: 'nahom@company.com',
    department: 'HR Department',
    position: 'HR Specialist'
  }
];

const seedData = async () => {
  try {
    // Clear existing data
    await User.deleteMany({});
    console.log('Cleared existing users');

    // Insert new employees
    const createdEmployees = await User.insertMany(employees);
    console.log(`Created ${createdEmployees.length} employees:`);
    
    createdEmployees.forEach(emp => {
      console.log(`- ${emp.name} (${emp.employeeId}) - ${emp.department}`);
    });

    console.log('\n✅ Database seeded successfully!');
    console.log('Employees are ready to submit forms:');
    console.log('1. Hannah (EMP001) - IT Department');
    console.log('2. Selam (EMP002) - Finance Department'); 
    console.log('3. Nahom (EMP003) - HR Department');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();