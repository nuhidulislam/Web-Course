"use server";

import { signIn } from "@/auth";

// export async function ceredntialLogin(formData) {
//   try {
//     const response = await signIn("credentials", {
//       email: formData.get("email"),
//       password: formData.get("password"),
//       redirect: false,
//     });
//     return response;
//   } catch (error) {
//     throw new Error(error?.message || String(error));
//   }
// }

export async function ceredntialLogin(formData) {
  try {
    const response = await signIn("credentials", {
      email: formData.get("email"),
      password: formData.get("password"),
      redirect: false,
    });

    if (response?.error) {
      throw new Error(response.error);
    }

    return response;
  } catch (error) {
    console.error("Login error:", error);

    if (error instanceof Error) {
      throw error;
    } else if (typeof error === "string") {
      throw new Error(error);
    } else {
      throw new Error("Login failed due to an unknown error");
    }
  }
}

export async function doSocialLogin(formData) {
  const action = formData.get("action");
  await signIn(action, { redirectTo: "/courses" });
}
