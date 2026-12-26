"use server";
import { cookies } from "next/headers";
import { Response } from "../../../shared/types/response";

type signin = {
  token: string;
};

export default async function SignIn(
  username: string,
  password: string,
): Promise<Response<signin>> {
  const req: Request = new Request("http://localhost:8888/api/auth/sign-in", {
    method: "POST",
    body: JSON.stringify({ username: username, password: password }),
  });

  try {
    const res = await fetch(req);
    const json = (await res.json()) as Response<signin>;

    if (!json.success || !json.data) {
      return json;
    }

    const cookieStorage = await cookies();
    cookieStorage.set("access_token", json.data.token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
    });

    return json;
  } catch {
    const error: Response = {
      success: false,
      error: {
        code: 500,
        message: "internal server error",
      },
    };
    return error;
  }
}
