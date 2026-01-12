import supabase from "@/src/lib/supabase";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";

export const createQuizAttempt = async (input: any) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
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

export const updateQuizAttempt = async (id: string, input: any) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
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

export const deleteQuizAttempt = async (id: string) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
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

export const getQuizAttempts = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .select("*")
      .eq("user_id", userId);

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const upsertQuizAttempts = async (attempts: any[]) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
      .upsert(attempts)
      .select();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getQuizAttemptsSince = async (
  userId: string,
  timestamp: string
) => {
  try {
    const { data, error } = await supabase
      .from("quiz_attempts")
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
