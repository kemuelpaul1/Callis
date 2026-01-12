import supabase from "@/src/lib/supabase";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";

export const createQuiz = async (input: any) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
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

export const updateQuiz = async (id: string, input: any) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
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

export const deleteQuiz = async (id: string) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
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

export const getQuizzes = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
      .select("*")
      .eq("user_id", userId);

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const upsertQuizzes = async (quizzes: any[]) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
      .upsert(quizzes) // Supabase upsert handles insert/update based on PK
      .select();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getQuizzesSince = async (userId: string, timestamp: string) => {
  try {
    const { data, error } = await supabase
      .from("quizzes")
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
