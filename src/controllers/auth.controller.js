const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const Tenant = require("../models/tenant.model");

exports.register = async (req, res, next) => {
  try {
    const { email, password, role, tenant_id } = req.body;

    if (!email || !password || !role || !tenant_id) {
      return res.status(400).json({ message: "All fields required" });
    }

    const tenant = await Tenant.findById(tenant_id);
    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase(), tenant_id });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists in this tenant" });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      email: email.toLowerCase(),
      password_hash,
      role,
      tenant_id
    });

    res.status(201).json({
      id: user._id,
      email: user.email,
      role: user.role
    });

  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password, tenant_id } = req.body;

    if (!email || !password || !tenant_id) {
      return res.status(400).json({ message: "All fields required" });
    }

    const tenant = await Tenant.findById(tenant_id);
    if (!tenant) {
      return res.status(404).json({ message: "Tenant not found" });
    }

    const user = await User.findOne({
      email: email.toLowerCase(),
      tenant_id
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign(
      {
        userId: user._id,
        role: user.role,
        tenant_id: user.tenant_id
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    next(error);
  }
};

exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.userId).select("-password_hash");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
};