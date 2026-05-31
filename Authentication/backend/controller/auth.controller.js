import { User } from "../models/user.model.js"
import { Role } from "../models/role.model.js"
import { generateVerificationToken } from "../utils/generateVerificationCode.js"
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";
import { sendVerifiactionEmail, sendWelcomeEmail, sendResetPasswordLink, sendResetSuccessEmail } from "../mailtrap/email.js"
import crypto from "crypto";
import bcrypt from "bcryptjs";



export const signup = async (req, res) => {
  const { email, password, name} = req.body;
  try {
    if (!email || !password || !name) {
      throw new Error("All fields are required");
    }
    const userAlreadyExists = await User.findOne({ email });

    if (userAlreadyExists) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }


    const hashedPassword = await bcrypt.hash(password, 10);

    const verificationToken = generateVerificationToken();
    let defaultRole = await Role.findOne({ name: "admin" });

    const user = new User({
      email,
      password: hashedPassword,
      name,
      isVerified: true,
      roles: [defaultRole._id],
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000
    })
    await user.save();
    
    defaultRole.users.push(user._id);
    await defaultRole.save();
    const token = generateTokenAndSetCookie(res, user._id);
    //await sendVerifiactionEmail(user.email, verificationToken)
    res.status(201).json({
      success: true,
      message: "user created successfully",
      token: token,
      user: {
        ...user._doc,
        password: undefined
      }
    })
  }
  catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ success: false, message: "user does not exixt" });
    }
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(400).json({ success: false, message: "Password is incorrect" });
    }
    generateTokenAndSetCookie(res, user._id);
    user.lastLogin = new Date();
    await user.save();
    res.status(200).json({
      success: true,
      message: "user logged in successfuly",
      user: {
        ...user._doc,
        password: undefined
      }
    });
  }
  catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}

export const logout = async (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ success: true, message: "Logged out successfully" })
}

export const verifyEmail = async (req, res) => {
  const { code } = req.body;
  try {
    const user = await User.findOne({
      verificationToken: code,
      verificationTokenExpiresAt: { $gt: Date.now() }
    })
    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired verification code" })
    }
    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpiresAt = undefined;
    await user.save();

    await sendWelcomeEmail(user.email, user.name);
    res.status(200).json({
      success: true,
      message: "email verified succesfully",
      user: {
        ...user._doc,
        password: undefined
      }
    })


  }
  catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) {
      res.status(400).json({ success: false, message: "user not found" });
    }
    const resetPasswordToken = crypto.randomBytes(20).toString("hex");
    const resetPasswordExpiresAt = Date.now() + 15 * 60 * 1000;

    user.resetPasswordToken = resetPasswordToken;
    user.resetPasswordExpiresAt = resetPasswordExpiresAt;

    await user.save();

    await sendResetPasswordLink(user.email, `${process.env.CLIENT_URL}/reset-password/${resetPasswordToken}`);
    res.status(200).json({
      success: true,
      message: "reset Password link send"
    })

  }
  catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export const resetPassword = async (req, res) => {
  const { token } = req.params;
  const { password } = req.body;
  try {
    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiresAt: { $gt: Date.now() }
    });
    const hashedPassword = await bcrypt.hash(password, 10);

    user.password = hashedPassword;
    user.resetPasswordExpiresAt = undefined;
    user.resetPasswordToken = undefined;
    await user.save();
    await sendResetSuccessEmail(user.email);
    res.status(200).json({
      success: true,
      message: "Password reset successfully"
    })



  }
  catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
}

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password");
    if (!user) {
      return res.status(400).json({ success: false, message: "user not found" })
    }
    res.status(200).json({ success: true, user });


  }
  catch (error) {
    res.status(400).json({ success: false, message: error.message })
  }
}

export const updateMe = async (req, res) => {
  try {
    const id = req.userId;
    console.log(id);
    const { name, email, password } = req.body;
    const user = await User.findById(id);
    if (!user) return res.status(400).json({ success: false, message: "user not found" });

    if (name) user.name = name;
    if (email) user.email = email;
    if (password) user.password = await bcrypt.hash(password, 10);
    await user.save();
    return res.status(200).json({ success: true, message: "User updated successfull" });
  }
  catch (error) {
    return res.status(400).json({ success: false, message: error.message });
  }
}

