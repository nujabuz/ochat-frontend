import { MouseEvent, useCallback, useState } from "react";
import SignUp from "../_services/SignUp";

export default function useSignUp({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  const [loading, setLoading] = useState(false);

  const signup = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      setLoading(true);
      const res = await SignUp(username, password);

      if (!res.success) {
        console.log(res.error?.message);
      }

      setLoading(false);
    },
    [username, password],
  );

  return { loading, signup };
}
