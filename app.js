import express from "express";
import cors from "cors";
import usersRouter from "./routes/users.js";

const app = express();
const PORT = process.env.PORT;
app.use(cors());
app.use(express.json());
app.use("/users", usersRouter)

app.get("/", (req, res) => {
  res.send("hello world");
});

app.listen(PORT, () => {
  console.log(`server listening on port: ${PORT}`);
});
