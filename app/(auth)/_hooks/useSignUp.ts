import { MouseEvent, useCallback, useState } from "react";
import SignUp from "../_services/SignUp";
import { Error } from "@/shared/types/response";
import { redirect } from "next/navigation";

export default function useSignUp({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null | undefined>(null);

  const signup = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();

      setError(null);
      setLoading(true);
      const res = await SignUp(username, password);

      if (!res.success) {
        setError(res.error);
        setLoading(false);
        return;
      }

      setLoading(false);
      redirect("/sign-in");
    },
    [username, password],
  );

  return { loading, error, signup };
}
