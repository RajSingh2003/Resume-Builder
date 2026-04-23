/**
 * Seed script — creates demo admin and user accounts
 * Run: node seed.js
 */
require('dotenv').config()
const mongoose = require('mongoose')
const User = require('./models/User')

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI)
  console.log('Connected to MongoDB')

  // Remove existing demo accounts
  await User.deleteMany({ email: { $in: ['admin@demo.com', 'user@demo.com'] } })

  await User.create([
    {
      name: 'Admin User',
      email: 'admin@demo.com',
      password: 'admin123',
      role: 'admin',
    },
    {
      name: 'Demo User',
      email: 'user@demo.com',
      password: 'user123',
      role: 'user',
    },
  ])

  console.log('✅ Demo accounts created:')
  console.log('   Admin: admin@demo.com / admin123')
  console.log('   User:  user@demo.com  / user123')
  await mongoose.disconnect()
}

seed().catch(err => { console.error(err); process.exit(1) })
