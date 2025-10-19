"use client";

import Login from "@/components/login";
import SignUp from "@/components/signUp";
import { useState } from "react";

export default function LoginPage() {
  const [signedIn, setSignedIn] = useState(false);
  const [mode, setMode] = useState("login"); // "login" or "sign up"

  return (
    <>
      {mode === "login" ? <Login mode={mode} /> : <SignUp mode={mode} />}

      {/* button to switch login and sign up modes */}
      <button
        type="button"
        className="w-full text-blue-500 hover:underline"
        onClick={() => setMode(mode === "login" ? "sign up" : "login")}
      >
        <p>
          {mode === "login" ? "Need an account?" : "Already have an account?"}
        </p>
      </button>
    </>
  );
}
