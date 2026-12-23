"use client";

import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import Link from "next/link";

// 1. Define validation schema (Zod v4)
const signUpSchema = z.object({
  email: z.email("Please enter a valid email address"),

  password: z.string().min(8, "Password must be at least 8 characters"),

  name: z
    .string()
    .min(1, "Full name is required")
    .max(30, "Name cannot exceed 30 characters"),

  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Username can only contain letters, numbers, and underscores",
    ),
});

// 2. Get TypeScript type from Zod
type SignUpFormData = z.infer<typeof signUpSchema>;

function AuthForms() {
  // 3. Initialize React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  });

  // 4. Handle form submission
  function onSubmit(data: SignUpFormData) {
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

      <Label>Name</Label>
      <Input type="text" placeholder="John Doe" {...register("name")} />
      {errors.name && (
        <p className="text-red-500 text-sm">{errors.name.message}</p>
      )}

      <Label>Username</Label>
      <Input type="text" placeholder="johndoe" {...register("username")} />
      {errors.username && (
        <p className="text-red-500 text-sm">{errors.username.message}</p>
      )}

      <Button size="responsive" type="submit" disabled={isSubmitting}>
        Sign Up
      </Button>

      <p>
        Already have an account?{" "}
        <span className="primary-text-gradient">
          <Link href="/sign-in">Sign In</Link>
        </span>
      </p>
    </form>
  );
}

export default AuthForms;
