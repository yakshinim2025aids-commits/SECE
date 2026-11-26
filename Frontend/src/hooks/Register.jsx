import React, { useState } from 'react'
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {z} from "zod"

const RegisterSchema= z.object({
    name:z.string().min(3,"Name must be at least 3 characters long"),
    email:z.string().email("Please enter a valid email address"),
    password:z.string().min(8,"Password must be at least 8 characters long")


})
const Register = () => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault()
    const result = RegisterSchema.safeParse(formData)
    if(result.success){
        console.log("Validation successful:")
    }
    console.log("Registration Details:", formData)

    alert("Registration Successful!")
  }

  return (
    <div>
      <h1>Register Form</h1>

      <form onSubmit={handleSubmit}>

        {/* Name */}
        <label htmlFor="name">Name:</label>
        <Input
          type="text"
          id="name"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        {/* Email */}
        <label htmlFor="email">Email:</label>
        <Input
          type="email"
          id="email"
          name="email"
          placeholder="Enter your email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        {/* Password */}
        <label htmlFor="password">Password:</label>
        <Input
          type="password"
          id="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        {/* Submit Button */}
        <Button type="submit">
          Submit
        </Button>

      </form>
    </div>
  )
}

export default Register