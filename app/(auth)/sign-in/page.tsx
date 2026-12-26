"use client";
import { useState } from "react";
import Button from "../_components/Button";
import Input from "../_components/Input";
import useSignIn from "../_hooks/useSignIn";
import Link from "next/link";

export default function SignIn() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { loading, error, signin } = useSignIn({
    username,
    password,
  });

  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans bg-background">
      <main className="flex flex-col w-full max-w-xl items-center justify-between px-8 py-16 rounded-xl gap-8 bg-foreground ">
        <h1 className="text-4xl text-white font-semibold tracking-tight w-full ">
          Sign In
        </h1>

        <Input
          disable={loading}
          title="Username"
          type="text"
          onChange={(e) => setUsername(e.target.value)}
        />
        <Input
          disable={loading}
          title="Password"
          type="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <p className="w-full text-start text-secondary text-lg">
          Don&apos;t have an account?{" "}
          <Link
            className="text-primary focus:outline-none focus:underline"
            href="/sign-up"
          >
            Sign Up
          </Link>
        </p>
        <div className="w-full flex items-center justify-between">
          {error?.message ? (
            <p className="text-red-600 bg-red-600/30 px-2 py-1 tracking-tight rounded-lg">
              {error.message}
            </p>
          ) : (
            <p></p>
          )}
          <Button
            title="Submit"
            disable={
              username === "" || password === "" || loading ? true : false
            }
            onClick={signin}
          />
        </div>
      </main>
    </div>
  );
}
