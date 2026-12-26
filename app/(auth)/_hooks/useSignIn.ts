import { MouseEvent, useCallback, useState } from "react";
import SignIn from "../_services/SignIn";

export default function useSignIn({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  const [loading, setLoading] = useState(false);

  const signin = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      setLoading(true);

      const res = await SignIn(username, password);

      if (!res.success) {
        console.log(res.error?.message);
      }

      setLoading(false);
    },
    [username, password],
  );

  return { loading, signin };
}
