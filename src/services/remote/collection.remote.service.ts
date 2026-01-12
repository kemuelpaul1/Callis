import supabase from "@/src/lib/supabase";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";

// TODO: input is any for now.
export const createCollection = async (input: any) => {
  try {
    const { data, error } = await supabase
      .from("collections")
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

export const updateCollection = async (id: string, input: any) => {
  try {
    const { data, error } = await supabase
      .from("collections")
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

export const deleteCollection = async (id: string) => {
  try {
    const { data, error } = await supabase
      .from("collections")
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

export const getCollections = async (userId: string) => {
  try {
    const { data, error } = await supabase
      .from("collections")
      .select("*")
      .eq("user_id", userId);

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const upsertCollections = async (collections: any[]) => {
  try {
    const { data, error } = await supabase
      .from("collections")
      .upsert(collections) // Supabase upsert handles insert/update based on PK
      .select();

    if (error) throw mapError({ code: error.code, status: 400 });
    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const getCollectionsSince = async (
  userId: string,
  timestamp: string
) => {
  try {
    const { data, error } = await supabase
      .from("collections")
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
