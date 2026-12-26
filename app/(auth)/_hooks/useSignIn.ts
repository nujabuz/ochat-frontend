import { MouseEvent, useCallback, useState } from "react";
import SignIn from "../_services/SignIn";
import { Error } from "../../../shared/types/response";
import { redirect } from "next/navigation";
export default function useSignIn({
  username,
  password,
}: {
  username: string;
  password: string;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null | undefined>(null);

  const signin = useCallback(
    async (e: MouseEvent<HTMLButtonElement>) => {
      e.preventDefault();
      setError(null);
      setLoading(true);

      const res = await SignIn(username, password);

      if (!res.success) {
        setError(res.error);
        setLoading(false);
        return;
      }

      setLoading(false);
      redirect("/myochat");
    },
    [username, password],
  );

  return { loading, error, signin };
}
