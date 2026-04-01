const { Property } = require('../models');

// ➕ Add Property
exports.addProperty = async (req, res) => {
  try {
    const data = req.body;

    const property = await Property.create({
      ...data,
      createdBy: req.user.id
    });

    res.status(201).json({
      message: 'Property added successfully',
      property
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// 📄 Get All Properties (Admin)
exports.getAllProperties = async (req, res) => {
  try {
    const { type, status } = req.query;

    const where = {};

    if (type) where.type = type;
    if (status) where.status = status;

    const properties = await Property.findAll({ where });

    res.json(properties);

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 🌍 Public - Available Properties
exports.getAvailableProperties = async (req, res) => {
  try {
    const properties = await Property.findAll({
      where: { status: 'Available' }
    });

    res.json(properties);

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 🔍 Get Single Property
exports.getPropertyById = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    res.json(property);

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// ✏️ Update Property
exports.updateProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    await property.update(req.body);

    res.json({
      message: 'Property updated successfully',
      property
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// ❌ Delete Property
exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    await property.destroy();

    res.json({ message: 'Property deleted successfully' });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// 🔄 Change Status
exports.updateStatus = async (req, res) => {
  try {
    const property = await Property.findByPk(req.params.id);

    if (!property) {
      return res.status(404).json({ message: 'Property not found' });
    }

    property.status = req.body.status;
    await property.save();

    res.json({
      message: 'Status updated successfully',
      status: property.status
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};