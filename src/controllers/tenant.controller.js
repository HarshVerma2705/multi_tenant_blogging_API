const Tenant = require("../models/tenant.model");
const User = require("../models/user.model");
const bcrypt = require("bcrypt");

exports.createTenant = async (req, res, next) => {
  try {
    const { name, adminEmail, adminPassword } = req.body;

    if (!name || !adminEmail || !adminPassword) {
      return res.status(400).json({ message: "Tenant name, adminEmail, and adminPassword are required" });
    }

    const existingTenant = await Tenant.findOne({ name: name.trim() });
    if (existingTenant) {
      return res.status(400).json({ message: "Tenant already exists" });
    }

    const tenant = await Tenant.create({
      name: name.trim()
    });

    const password_hash = await bcrypt.hash(adminPassword, 10);
    const adminUser = await User.create({
      email: adminEmail.toLowerCase(),
      password_hash,
      role: "ADMIN",
      tenant_id: tenant._id
    });

    res.status(201).json({
      tenant,
      admin: {
        id: adminUser._id,
        email: adminUser.email,
        role: adminUser.role
      }
    });

  } catch (error) {
    next(error);
  }
};

exports.getTenants = async (req, res, next) => {
  try {
    const tenants = await Tenant.find().sort({ created_at: -1 });
    res.json(tenants);
  } catch (error) {
    next(error);
  }
};