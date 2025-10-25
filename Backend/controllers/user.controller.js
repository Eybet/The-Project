const User = require("../models/user.model");
const Crypto = require("crypto-js");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { username, email, password } = req.body;
  // const newUser = new User(req.body)

  // const savedUser = await newUser.save()

  // try{
  //  res.status(200).json(savedUser)
  // } catch (err){
  //  res.status(500).json(err.message)
  // }

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(403).json("User already exists");
    }

    const hashedPassword = Crypto.AES.encrypt(
      password,
      process.env.SECRET_PASS
    ).toString();

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();
    res.status(201).json(savedUser);
  } catch (err) {
    res.status(500).json(err.message);
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json("User does not exist");
    }

    const decryptedPassword = Crypto.AES.decrypt(
      user.password,
      process.env.SECRET_PASS
    ).toString(Crypto.enc.Utf8);

    if (decryptedPassword !== password) {
      return res.status(401).json("Incorrect password");
    }

    const payload = {
      id: user._id,
      role: user.role,
    };

    const token = jwt.sign(payload, process.env.SECRET_TOKEN, {
      expiresIn: "2d",
    });

    res.status(200).json({ ...user._doc, accessToken: token });
  } catch (err) {
    res.status(500).json(err.message);
  }
};

module.exports = { register, login };
