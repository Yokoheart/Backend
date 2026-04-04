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
  } catch (error) {}
};
export { registerUser };
