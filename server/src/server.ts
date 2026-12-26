import "dotenv/config";
import express from "express";
import testsRouter from "./routes/testsRouter";
import path from "node:path";
import requireInternalSecret from "./middleware/requireInternalSecret";

const app = express();

const PORT = process.env.PORT;

app.use(express.json());
app.use("/screenshots", express.static(path.join(__dirname, "../../shared/screenshots")))

app.get("/", (req, res) => {
  console.log("got the request from frontend");
  return res.status(200).json({ message: "request recieved" });
});

app.use("/api/tests", requireInternalSecret ,testsRouter);

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
