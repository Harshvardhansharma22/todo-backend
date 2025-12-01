import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
.connect(process.env.MONGO_URI)
.then(() => console.log("DB Connected"))
.catch((err) => console.log(err));

const Todo = mongoose.model(
"Todo",
new mongoose.Schema({
    text: String,
})
);

app.get("/Todo", async (req, res) => {
res.json(await Todo.find());
});

app.listen(5000, () => console.log("Server running on port 5000"));