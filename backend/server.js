import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();
const PORT = 5642;

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://localhost:27017/ProbaIT")
  .then(() => {
    console.log("da ma daa");
  })
  .catch((e) => {
    console.log(e);
  });

const userSchema = new mongoose.Schema({
  name: String,
  phone: String, 
  email: String,
  parola: String,
});

const userModel = mongoose.model("users", userSchema);

app.post("/user-post", async (req, res) => {
  try {
    console.log(req.body);
    await userModel.create({
      name: req.body.name,
      phone: req.body.phone,
      email: req.body.email,
      parola: req.body.parola,
    });

    res.status(201).json({ message: "Utilizator salvat!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Eroare la salvare" });
  }
});

app.post("/user-login", async (req, res) => {
  try {
    const { email, parola } = req.body;

    const user = await userModel.findOne({ email: email });
    if (!user) {
      return res.status(401).json({ error: "Nu există niciun cont cu acest email!" });
    }

    if (user.parola !== parola) {
      return res.status(401).json({ error: "Parola este greșită!" });
    }

    res.status(200).json({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Eroare la autentificare" });
  }
});

app.listen(PORT, () => {
  console.log("Viata de caine");
});