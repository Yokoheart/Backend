import { User } from "../models/user.model.js";

const registerUser = async (req, res) => {
  //basic validation
  try {
    //Feilds fill Check
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All feilds are requried!!" });
    }

    //Existing User check
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: "User is already register!" });
    }

    //Creating the the User
    const user = await User.create({
      username,
      email: email.toLowerCase(),
      password,
    });

    //User Created
    res.status(201).json({
      message: "User registered",
      user: { id: user._id, email: user.email, username: user.username },
    });
  } catch (error) {
    //Catching the server error
    res
      .status(500)
      .json({ message: "Internal server error", error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    // 1. Extract first
    const { email, password } = req.body;

    // 2. Validate
    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are needed!",
      });
    }

    // 3. Find user
    const user = await User.findOne({
      email: email.toLowerCase(),
    });

    // 4. Don't reveal user existence
    if (!user) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 5. Compare password
    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(401).json({
        message: "Invalid credentials",
      });
    }

    // 6. Success
    res.status(200).json({
      message: "User logged in",
      user: {
        id: user._id,
        email: user.email,
        username: user.username,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal server Error",
    });
  }
};

//For loginout
const logoutUser = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({
      email,
    });

    if (!user)
      return res.status(404).json({
        message: "User not found",
      });

    res.status(200).json({
      message: "Logout successful",
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

export { registerUser, loginUser };
