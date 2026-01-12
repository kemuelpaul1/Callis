import supabase from "@/src/lib/supabase";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";

export const createMcq = async (input: any) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .insert(input)
      .select()
      .single();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const updateMcq = async (id: string, input: any) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .update(input)
      .eq("id", id)
      .select()
      .single();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const deleteMcq = async (id: string) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .delete()
      .eq("id", id)
      .select()
      .single();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getMcqs = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .select("*")
      .eq("user_id", userId);

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const upsertMcqs = async (mcqs: any[]) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .upsert(mcqs) // Supabase upsert handles insert/update based on PK
      .select();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getMcqsSince = async (userId: string, timestamp: string) => {
  try {
    const { data, error } = await supabase
      .from("multiple_choice_questions")
      .select("*")
      .eq("user_id", userId)
      .gt("updated_at", timestamp);

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};
