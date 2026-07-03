const Permission = require('../models/permission');

exports.createPermission = async (req, res) => {
  try {
    const permission = await Permission.create(req.body);
    res.status(201).json({ success: true, data: permission });
  } catch (err) {
    if (err.code === 11000)
      return res.status(400).json({ error: 'Permission already exists' });
    res.status(500).json({ error: err.message });
  }
};

exports.getAllPermissions = async (req, res) => {
  try {
    const permissions = await Permission.find();
    res.json({ success: true, data: permissions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updatePermission = async (req, res) => {
  try {
    const permission = await Permission.findByIdAndUpdate(
      req.params.id, req.body, { new: true }
    );
    if (!permission) return res.status(404).json({ error: 'Permission not found' });
    res.json({ success: true, data: permission });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deletePermission = async (req, res) => {
  try {
    await Permission.findByIdAndUpdate(req.params.id, { deletedAt: new Date() });
    res.json({ success: true, message: 'Permission deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};