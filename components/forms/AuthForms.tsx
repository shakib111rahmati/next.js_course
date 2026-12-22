"use client"

import React, { useState } from "react"
import {z} from "react-hook-form"
import {useForm } from "react-hook-form"
import {zodResolver} from @hookform/resolvers/zod
import { Button } from "@/components/ui/button"
import { Label } from "../ui/label"
import { Input } from "../ui/input"
import Link from "next/link"

const AuthForms = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
    username: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <form className="flex flex-col gap-3 mt-10">
      <Label>Email Address</Label>
      <Input
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="name@example.com"
      />

      <Label>Password</Label>
      <Input
        type="password"
        name="password"
        minLength={4}
        value={formData.password}
        onChange={handleChange}
        placeholder="••••••••"
      />

      <Label>Name</Label>
      <Input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="John Doe"
      />

      <Label>Username</Label>
      <Input
        type="text"
        name="username"
        value={formData.username}
        onChange={handleChange}
        placeholder="johndoe"
      />

      <Button size="responsive" type="submit">
        Sign In
      </Button>

      <p>
        Already have an account?{" "}
        <span className="primary-text-gradient">
          <Link href="/sign-up">Sign Up</Link>
        </span>
      </p>
    </form>
  )
}

export default AuthForms
