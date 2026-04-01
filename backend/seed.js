require('dotenv').config();
const bcrypt = require('bcrypt');
const { sequelize, User } = require('./models');

const seed = async () => {
  await sequelize.sync();

  const hashedPassword = await bcrypt.hash('admin123', 10);

  await User.create({
    name: 'Super Admin',
    email: 'admin@gmail.com',
    password: hashedPassword,
    role: 'superadmin'
  });

  console.log('SuperAdmin created');
  process.exit();
};
const existing = await User.findOne({
  where: { email: 'admin@gmail.com' }
});

if (existing) {
  console.log('SuperAdmin already exists');
  return process.exit();
}
seed();