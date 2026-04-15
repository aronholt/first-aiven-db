import { Router } from "express";
import { User } from "../models/index.js";
const router = Router();

router.get("/", async (req, res) => {
  const users = await User.findAll();
  res.json(users);
});
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    const user = await User.create({ name: name });
    res.json({ message: "User created", user });
  } catch (e) {
    console.log(e);
    res.send("error");
  }
});

export default router;
