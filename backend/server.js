import express from "express";
import cors from "cors";
import { supabase } from "./db.js"; // note the .js extension with ES modules

const app = express();
app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/test-db", async (req, res) => {
  try {
    // Requires service role key
    const { data, error } = await supabase.auth.admin.listUsers({ limit: 1 });

    if (error) throw error;

    res.status(200).json({
      message: "Supabase connection successful!",
      sample: data,
    });
  } catch (error) {
    console.error("Supabase connection error:", error.message);
    res.status(500).json({
      message: "Supabase connection failed.",
      error: error.message,
    });
  }
});

app.post("/test-db", async (req, res) => {
  console.log("Received body:", req.body);
  res.status(200).json({ message: "POST request successful", body: req.body });
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
