import { LoginInput } from "@/src/features/login/loginSchema";
import { RegisterInput } from "@/src/features/register/registerSchema";
import supabase from "@/src/lib/supabase";
import { AppError } from "@/src/shared/errors/AppError";
import { mapError } from "@/src/shared/errors/errorMapper";
import { decode } from "base64-arraybuffer";
import * as FileSystem from "expo-file-system/legacy";

export const register = async (data: RegisterInput) => {
  try {
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
    });

    if (authError)
      throw mapError({ code: authError.code, status: authError.status });
    if (!authData) throw mapError({ code: "auth_error", status: 500 });
    if (!authData.user) throw mapError({ code: "auth_error", status: 500 });

    // Upload the profile url to the storage
    // Continue if error
    let profile;
    if (data.profileUrl) {
      profile = await uploadAvatar(authData.user.id, data.profileUrl || "");
    }

    const { error: profileError } = await supabase.from("profiles").upsert({
      id: authData.user.id,
      email: data.email,
      name: data.name,
      role: data.role,
      profile_url: profile || "",
    });
    if (profileError) throw mapError({ code: profileError.code, status: 400 });

    return authData;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const login = async (data: LoginInput) => {
  try {
    const { data: loginData, error: loginError } =
      await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });
    if (loginError)
      throw mapError({ code: loginError.code, status: loginError.status });
    if (!loginData) throw mapError({ code: "auth_error", status: 500 });
    if (!loginData.user) throw mapError({ code: "auth_error", status: 500 });
    return loginData;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export const logout = async () => {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) throw mapError({ code: error.code, status: error.status });
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};
export const checkEmail = async (email: string) => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("email")
      .eq("email", email)
      .maybeSingle();
    if (data) throw mapError({ code: "email_taken", status: 409 });
    if (error) {
      throw mapError({ code: error.code, status: 400 });
    }

    return data;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: error.code, status: error.status });
  }
};

export async function uploadAvatar(userId: string, imageUri: string) {
  try {
    const base64 = await FileSystem.readAsStringAsync(imageUri, {
      encoding: "base64",
    });
    const filePath = `${userId}/${new Date().getTime()}.png`;
    const contentType = "image/png";

    const { data, error } = await supabase.storage
      .from("avatars")
      .upload(filePath, decode(base64), {
        contentType,
        upsert: true,
      });

    if (error) throw mapError({ code: "upload_failed", status: 500 });

    if (data) {
      const { data: publicUrl } = supabase.storage
        .from("avatars")
        .getPublicUrl(data.path);
      return publicUrl.publicUrl;
    }
    return null;
  } catch (error: any) {
    if (error instanceof AppError) throw error;
    throw mapError({ code: "upload_failed", status: 500 });
  }
}
