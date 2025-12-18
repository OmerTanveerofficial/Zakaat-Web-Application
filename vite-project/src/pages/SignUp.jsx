import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Eye, EyeOff } from "lucide-react";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[linear-gradient(to_bottom,#efffee_0%,#f7fff9_60%,#ffffff_100%)]">
      <div className="flex flex-col md:flex-row w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl">
        <div className="w-full md:w-1/2 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#33A248] text-center mb-2">
            Welcome to SadqaZakat
          </h1>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 text-center">
            Sign Up
          </h2>
          <p className="text-green-600 mt-1 text-sm sm:text-base text-center">
            Create your free account
          </p>

          <form className="mt-8 space-y-5">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="Your full name" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="you@example.com" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contact">Contact Number</Label>
              <Input id="contact" type="tel" placeholder="+92 300 0000000" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Input id="nationality" placeholder="e.g. Pakistani" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="country">Country of Residence</Label>
              <Input id="country" placeholder="e.g. Pakistan" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pr-10"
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

            <div className="space-y-2">
              <Label htmlFor="confirm-password">Confirm Password</Label>
              <div className="relative">
                <Input
                  id="confirm-password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-[#33A248]"
                  tabIndex={-1}
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="donor" />
              <Label htmlFor="donor" className="text-sm">
                Are you Donor?
              </Label>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="needy" />
              <Label htmlFor="needy" className="text-sm">
                Are you Needy?
              </Label>
            </div>

            <Button className="w-full py-3 font-semibold text-white rounded-xl bg-[#33A248] hover:bg-[#2b8e3e] transition">
              Sign Up
            </Button>

            <Link to="/home">
              <Button className="w-full py-3 font-semibold text-white rounded-xl bg-[#33A248] hover:bg-[#2b8e3e] transition mt-2">
                Return to Home Page
              </Button>
            </Link>

            <p className="text-center text-sm text-gray-600">
              Already have an account?{" "}
              <Link
                to="/signin"
                className="text-[#33A248] font-semibold hover:underline"
              >
                Log in
              </Link>
            </p>

            <p className="text-xs text-gray-500 text-center">
              By clicking “Sign up” I agree to SadqaZakat’s{" "}
              <a href="#" className="text-[#33A248] underline">
                Terms of Service
              </a>
              .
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
              <p className="text-sm italic mb-4">
                “Your small act of kindness can make a big difference.”
              </p>
              <p className="font-semibold text-sm">Name</p>
              <p className="text-xs text-gray-300">Lahore, Pakistan</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
