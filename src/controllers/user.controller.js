
import bcrypt from "bcrypt";
import { supabase } from "../config/supabase.js";

export const signupUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const { data } = await supabase
      .from("users")
      .select("id")
      .eq("email", email)
      .single();

    if (data) return res.status(409).json({ error: "Email exists" });

    const hashed = await bcrypt.hash(password, 10);

    const { error } = await supabase.from("users").insert([
      { name, email, password: hashed }
    ]);

    if (error) throw error;

    res.status(201).json({ message: "User registered" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteUser = async (req, res) => {
  const { userId } = req.params;

  const { error } = await supabase
    .from("users")
    .delete()
    .eq("id", userId);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "User and todos deleted" });
};
