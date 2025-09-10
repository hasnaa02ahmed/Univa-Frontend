import React, { useState } from "react";
import Logo from '../../components/Logo.tsx';
import Input from '../../components/Input.tsx';
import Button from '../../components/Button.tsx';


const Login: React.FC = () => {
  const [formData, setFormData] = useState({
    emailOrUsername: "",
    password: "",
    rememberMe: false,
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login attempt:", formData);
    // TODO: API call here
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <h1 className="text-center text-primary font-bold text-2xl mb-6">
          Welcome back
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            id="emailOrUsername"
            label="Email or Username"
            value={formData.emailOrUsername}
            placeholder="Enter your email or username"
            onChange={(e) => handleChange("emailOrUsername", e.target.value)}
          />
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            label="Password"
            value={formData.password}
            placeholder="Enter your password"
            onChange={(e) => handleChange("password", e.target.value)}
          />

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.rememberMe}
                onChange={(e) => handleChange("rememberMe", e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <button type="button" className="text-primary hover:underline">
              Forgot password?
            </button>
          </div>

          <Button type="submit" fullWidth>
            Log in
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
