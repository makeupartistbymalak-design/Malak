import { supabase } from "./supabase";
export async function getCurrentProfile() {
  if (!supabase) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  const { data, error } = await supabase.from("profiles").select("*").eq("id", user.id).single();
  if (error) throw error;
  return data;
}
export async function signIn(email: string, password: string) {
  if (!supabase) throw new Error("DEMO_MODE");
  return supabase.auth.signInWithPassword({ email, password });
}
export async function signUp(email: string, password: string, fullName: string, phone: string) {
  if (!supabase) throw new Error("DEMO_MODE");
  return supabase.auth.signUp({ email, password, options: { data: { full_name: fullName, phone } } });
}
