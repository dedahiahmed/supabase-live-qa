"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function JoinForm() {
  const router = useRouter();
  const [code, setCode] = useState("");

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        router.push(`/s/${code.trim().toUpperCase()}`);
      }}
      className="space-y-3"
    >
      <label htmlFor="code" className="block text-sm font-medium">
        Code de la session
      </label>
      <input
        id="code"
        value={code}
        onChange={(event) => setCode(event.target.value)}
        placeholder="SUPA26"
        autoComplete="off"
        autoCapitalize="characters"
        required
        className="input text-center text-2xl font-semibold tracking-[0.3em] uppercase"
      />
      <button className="btn w-full text-lg">Rejoindre</button>
    </form>
  );
}
