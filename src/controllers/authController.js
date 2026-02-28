// import jwt from "jsonwebtoken";
// import User from "../models/User.js";

// export const SECRET_KEY = process.env.JWT_SECRET || "Admin123";


// const generateToken = (user) => {
//   return jwt.sign(
//     { userId: user._id.toString(), 
//       role:user.role
//     }, 
//     SECRET_KEY,
//     { expiresIn: "24h" }
//   );
// };

// export const register = async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;
//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(400).json({ message: "User already exists" });

//     const user = await User.create({ name, email, password, role: role || "user" });
//     const token = generateToken(user);

//     res.status(201).json({
//       message: "User registered successfully",
//       token,
//       user: { id: user._id, name: user.name, role: user.role }
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Register error", error: error.message });
//   }
// };

// export const login = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user || !(await user.comparePassword(password))) {
//       return res.status(400).json({ message: "Invalid email or password" });
//     }

//     const token = generateToken(user);
//     res.json({
//       message: "Login successful",
//       token,
//       user: { id: user._id, name: user.name, role: user.role }
//     });
//   } catch (error) {
//     res.status(500).json({ message: "Login error", error: error.message });
//   }
// };







import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const SECRET_KEY = process.env.JWT_SECRET || "Admin123";

const generateToken = (user) => {
  return jwt.sign(
    {
      userId: user._id.toString(),
      role: user.role
    },
    SECRET_KEY,
    { expiresIn: "24h" }
  );
};

// ================= REGISTER =================
export const register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    const user = await User.create({
      name,
      email,
      password,
      role: role || "user"
    });

    const token = generateToken(user);

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Register error",
      error: error.message
    });
  }
};

// ================= LOGIN =================
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(400).json({
        success: false,
        message: "Invalid email or password"
      });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Login error",
      error: error.message
    });
  }
};