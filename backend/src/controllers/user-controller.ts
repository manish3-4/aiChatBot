import { Request, Response, NextFunction } from "express";
import User from "../models/User.js";
import { compare, hash } from "bcrypt";
import { createToken } from "../utils/token-manager.js";
import { COOKIE_NAME } from "../utils/constants.js";

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //get all users from the database
  try {
    const users = await User.find();
    return res.status(200).json({ message: "ok", users });
  } catch (error) {
    console.log("Error fetching users:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const userSignup = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //user signup
  try {
    const { name, email, password } = req.body;
    const found = await User.findOne({ email });
    if (found) return res.status(401).send("User exists");
    const hashedPassword = await hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    //create token and store cookie
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      domain: "localhost",
      signed: true,
      path: "/",
    });
    const token = createToken(user._id.toString(), user.email, "7d");
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    res.cookie(COOKIE_NAME, token, {
      path: "/",
      domain: "localhost",
      expires,
      httpOnly: true,
      signed: true,
    });
    return res.status(200).json({ message: "User Created", name:user.name, email:user.email });
  } catch (error) {
    console.log("Error in Signup", error);
    return res.status(500).json({ message: "Error in signup" });
  }
};

export const userLogin = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  //user login
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "User does not exist" });
    const isMatch = await compare(password, user.password);
    if (!isMatch) res.status(403).send("Incorrect Passowrd");
    //clear cookies
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      domain: "localhost",
      signed: true,
      path: "/",
    });
    //create token and store cookie
    const token = createToken(user._id.toString(), user.email, "7d");
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    res.cookie(COOKIE_NAME, token, {
      expires,
      httpOnly: true,
      domain: "localhost",
      path: "/",
      signed: true,
    });

    return res
      .status(200)
      .json({
        message: "Login Successful",
        name: user.name,
        email: user.email,
      });
  } catch (error) {
    console.log("Error in login", error);
    return res.status(500).json({ message: "Error in login" });
  }
};
