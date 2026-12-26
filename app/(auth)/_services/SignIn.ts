export default async function SignIn(
  username: string,
  password: string,
): Promise<undefined> {
  const req: Request = new Request("http://localhost:8888/api/auth/sign-in", {
    method: "POST",
    body: JSON.stringify({ username: username, password: password }),
  });

  const res = await fetch(req);
  const json = await res.json();
  return json;
}
