"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type AuthFormProps = {
  mode: "login" | "register";
};

export function AuthForm({ mode }: AuthFormProps) {
  const [loading, setLoading] = useState(false);
  const isRegister = mode === "register";

  return (
    <Card className="w-full max-w-md p-6">
      <div>
        <h1 className="text-xl font-semibold text-text">{isRegister ? "Create buyer account" : "Log in to PoolTrade"}</h1>
        <p className="mt-2 text-sm text-slate-500">
          {isRegister
            ? "Register your company to join verified group imports."
            : "Access orders, messages, wallet balances, and import documents."}
        </p>
      </div>
      <form
        className="mt-6 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          setLoading(true);
          window.setTimeout(() => setLoading(false), 900);
        }}
      >
        {isRegister ? (
          <div className="space-y-2">
            <Label htmlFor="company">Company name</Label>
            <Input id="company" name="company" required placeholder="Acme Retail Ltd" />
          </div>
        ) : null}
        <div className="space-y-2">
          <Label htmlFor="email">Work email</Label>
          <Input id="email" name="email" type="email" required placeholder="buyer@company.co.ke" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" name="password" type="password" required minLength={8} placeholder="Minimum 8 characters" />
        </div>
        {isRegister ? (
          <div className="space-y-2">
            <Label htmlFor="kra">KRA PIN or business ID</Label>
            <Input id="kra" name="kra" required placeholder="P051234567A" />
          </div>
        ) : null}
        <Button className="w-full" type="submit" isLoading={loading}>
          {isRegister ? "Create account" : "Log in"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-500">
        {isRegister ? "Already registered?" : "New to PoolTrade?"}{" "}
        <Link className="font-medium text-accent hover:text-secondary" href={isRegister ? "/login" : "/register"}>
          {isRegister ? "Log in" : "Create an account"}
        </Link>
      </p>
    </Card>
  );
}
