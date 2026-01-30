
import { supabase } from "../config/supabase.js";

export const addTodo = async (req, res) => {
  const { title, description, userId } = req.body;

  const { error } = await supabase.from("todos").insert([
    { title, description, user_id: userId }
  ]);

  if (error) return res.status(400).json({ error: error.message });

  res.status(201).json({ message: "Todo added" });
};

export const getMyTodos = async (req, res) => {
  const { userId } = req.params;

  const { data, error } = await supabase
    .from("todos")
    .select("*")
    .eq("user_id", userId);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

export const updateTodo = async (req, res) => {
  const { todoId } = req.params;

  const { error } = await supabase
    .from("todos")
    .update(req.body)
    .eq("id", todoId);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Todo updated" });
};

export const deleteTodo = async (req, res) => {
  const { todoId } = req.params;

  const { error } = await supabase
    .from("todos")
    .delete()
    .eq("id", todoId);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Todo deleted" });
};
