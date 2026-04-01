const { User } = require('../models');

// GET ALL ADMINS
exports.getAllAdmins = async (req, res) => {
  try {
    const admins = await User.findAll({
      where: { role: 'admin' },
      attributes: { exclude: ['password'] }
    });

    res.json(admins);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// TOGGLE ACTIVE STATUS
exports.toggleAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await User.findByPk(id);
    if (!admin || admin.role !== 'admin') {
      return res.status(404).json({ message: 'Admin not found' });
    }

    admin.isActive = !admin.isActive;
    await admin.save();

    res.json({
      message: 'Admin status updated',
      isActive: admin.isActive
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE ADMIN
exports.deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const admin = await User.findByPk(id);
    if (!admin || admin.role !== 'admin') {
      return res.status(404).json({ message: 'Admin not found' });
    }

    await admin.destroy();

    res.json({ message: 'Admin deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};