"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import Link from "next/link";

// 1. Define validation schema (Zod v4)
const signInSchema = z.object({
  email: z.email("Please enter a valid email address"),

  password: z.string().min(8, "Password must be at least 8 characters"),
});

type SignInFormData = z.infer<typeof signInSchema>;

function SignIn() {
  // 3. Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });

  // 4. Handle form submission
  function onSubmit(data: SignInFormData) {
    console.log(data);
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-3 mt-10"
      noValidate
    >
      <Label>Email Address</Label>
      <Input
        type="email"
        placeholder="name@example.com"
        {...register("email")}
      />
      {errors.email && (
        <p className="text-red-500 text-sm">{errors.email.message}</p>
      )}

      <Label>Password</Label>
      <Input type="password" placeholder="••••••••" {...register("password")} />
      {errors.password && (
        <p className="text-red-500 text-sm">{errors.password.message}</p>
      )}

      <Button size="responsive" type="submit" disabled={isSubmitting}>
        Sign In
      </Button>

      <p>
        Already have an account?{" "}
        <span className="primary-text-gradient">
          <Link href="/sign-up">Sign Up</Link>
        </span>
      </p>
    </form>
  );
}

export default SignIn;
