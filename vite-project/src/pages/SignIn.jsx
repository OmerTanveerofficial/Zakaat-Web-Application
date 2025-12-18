import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

export default function SignIn() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[linear-gradient(to_bottom,#e7f9e8_0%,#f6fff8_50%,#ffffff_100%)]">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl">
        
        <div className="w-full md:w-1/2 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#33A248] text-center mb-2">
            Welcome Back to SadqaZakat
          </h1>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 text-center">
            Sign In
          </h2>
          <p className="text-green-600 mt-1 text-sm sm:text-base text-center">
            Continue your journey of giving 🌿
          </p>

          <form className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="border-gray-300 focus:border-[#33A248] focus-visible:ring-[#33A248]"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="border-gray-300 focus:border-[#33A248] focus-visible:ring-[#33A248] pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-[#33A248]"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <Button className="w-full py-3 font-semibold text-white rounded-xl bg-[#33A248] hover:bg-[#2b8e3e] transition">
              Sign In
            </Button>

            <Link to="/home">
              <Button className="w-full py-3 font-semibold text-white rounded-xl bg-[#33A248] hover:bg-[#2b8e3e] transition">
                Return to Home Page
              </Button>
            </Link>

            <p className="text-center text-sm text-gray-600">
              Don’t have an account?{" "}
              <Link to="/signup" className="text-[#33A248] font-semibold hover:underline">
                Sign Up
              </Link>
            </p>

            <p className="text-xs text-gray-500 text-center">
              By clicking “Sign In” I agree to SadqaZakat’s{" "}
              <a href="#" className="text-[#33A248] underline">
                Terms of Service
              </a>.
            </p>
          </form>
        </div>
        <div className="relative w-full md:w-1/2 h-64 md:h-auto">
          <img
            src="/images/charity-bg.jpg"
            alt="Charity background"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center text-center p-6 text-white">
            <div className="max-w-xs">
              <img
                src="/images/profile.jpg"
                alt="User"
                className="w-16 h-16 rounded-full border-4 border-white mx-auto mb-4"
              />
              <p className="text-sm sm:text-base italic mb-4">
                “Even the smallest contribution can change lives.”
              </p>
              <p className="font-semibold text-sm sm:text-base">Name</p>
              <p className="text-xs text-gray-300">Lahore, Pakistan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
