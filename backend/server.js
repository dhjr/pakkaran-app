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
    const { data, error } = await supabase.from("users").select("*").limit(1); // replace with a real table
    if (error) throw error;

    res
      .status(200)
      .json({ message: "Database connection successful!", sample: data });
  } catch (error) {
    console.error("Database connection error:", error.message);
    res
      .status(500)
      .json({ message: "Database connection failed.", error: error.message });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
