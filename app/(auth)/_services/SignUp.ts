import { Response } from "../../../shared/types/response";

export default async function SignUp(
  username: string,
  password: string,
): Promise<Response> {
  const req: Request = new Request("http://localhost:8888/api/auth/sign-up", {
    method: "POST",
    body: JSON.stringify({ username: username, password: password }),
  });

  const res = await fetch(req);
  const json = (await res.json()) as Response;

  return json;
}
