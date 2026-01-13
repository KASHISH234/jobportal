const User = require("../models/User");
const jwt = require("jsonwebtoken");

console.log(
  "Resolved User path:",
  require.resolve("../models/User"
  ),User
);


// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "60d",
  });
};

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res) => {
  try {
    const { name, email, password, avatar,role } = req.body;

    //  console.log(req.body);
    // Check if user already exists
    const userExists = await User.findOne({ email });
    console.log(userExists);
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }
 
    // Create user
    const user = await User.create({
      name,
      email,
      password,
      avatar,
      role,
    });

      console.log(user);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar || ' ',
      role: user.role,
      token: generateToken(user._id),
      companyName: user.companyName || ' ',
      companyDescription: user.companyDescription || ' ',
      companyLogo: user.companyLogo || ' ',
      resume: user.resume || ' ',
    });

  
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user || ! (await user.matchPassword(password))) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    // Match password
    // const isMatch = await user.matchPassword(password);
    // if (!isMatch) {
    //   return res.status(400).json({ message: "Invalid credentials" });
    // }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id),
      avatar: user.avatar || ' ',
      token: generateToken(user._id),
      companyName: user.companyName || ' ',
      companyDescription: user.companyDescription || ' ',
      companyLogo: user.companyLogo || ' ',
      resume: user.resume || ' ',
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @desc    Get logged-in user
// @route   GET /api/auth/me
// @access  Private
exports.getMe = async (req, res) => {
  res.json(req.user);
};
