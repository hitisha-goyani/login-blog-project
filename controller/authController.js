import User from "../model/user.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET = "WEB_KEY";


export const showRegister = (req, res) => {
  res.render("register", { error: null });
};


export const showLogin = (req, res) => {
  res.render("login", { error: null });
};


export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  const exist = await User.findOne({ email });
  if (exist) return res.render("register", { error: "Email exists" });

  const user = new User({ name, email, password });
  await user.save();

  res.redirect("/login");
};


export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.render("login", { error: "Invalid credentials" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.render("login", { error: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, SECRET);
  res.cookie("token", token, { httpOnly: true });

  res.redirect("/blog/get");
};


export const logoutUser = (req, res) => {
  res.clearCookie("token");
  res.redirect("/login");
};
