import React, { useState } from "react";
import axios from "axios";
import { authApi } from "../api/authApi";

const Register: React.FC<{
  onRegisterSuccess: () => void;
  onBackToLogin: () => void;
}> = ({ onRegisterSuccess, onBackToLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string>("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const { data } = await authApi.register(username, password);

      setSuccess(`User "${data.userName}" registered successfully!`);
      setUsername("");
      setPassword("");
      setConfirmPassword("");

      onRegisterSuccess();
    } catch (err: unknown) {
      let message = "Registration failed";
      if (axios.isAxiosError(err)) {
        message = err.response?.data?.detail || message;
      }
      setError(message);
    }
  };

  return (
    <div className="fixed inset-0 bg-[linear-gradient(135deg,rgba(75,31,0,0.95),rgba(19,14,0,0.98))] flex items-center justify-center min-h-screen p-[20px] z-[1]">
      <div className="bg-[linear-gradient(135deg,#ffffff,#f9f3f0)] rounded-[20px] p-[48px_40px] max-[480px]:p-[32px_24px] max-w-[420px] w-full shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-[rgba(243,212,199,0.3)] animate-[slideUp_0.35s_ease-in-out]">
        <h2 className="text-center text-[28px] max-[480px]:text-[24px] font-bold text-[#4a3a30] mb-[32px] max-[480px]:mb-[24px] tracking-[-0.5px]">Register</h2>
        {error && <div className="p-[12px_14px] bg-[rgba(198,40,40,0.1)] border-l-4 border-[#c62828] rounded-[6px] text-[#ad1f1f] text-[14px] font-semibold mb-[16px] animate-[slideInLeft_0.3s_ease-in-out]">{error}</div>}
        {success && (
          <div className="p-[12px_14px] bg-[rgba(46,125,50,0.1)] border-l-4 border-[#2e7d32] rounded-[6px] text-[#1b5e20] text-[14px] font-semibold mb-[16px] animate-[slideInLeft_0.3s_ease-in-out]">{success}</div>
        )}
        <form onSubmit={handleSubmit} className="flex flex-col gap-[16px] mb-[20px]">
          <input
            className="p-[14px_16px] max-[480px]:p-[12px_14px] border-2 border-[#e2b5a2] rounded-[10px] text-[15px] max-[480px]:text-[14px] bg-[#f9f3f0] text-[#4a3a30] outline-none transition-all duration-300 ease-in-out font-medium placeholder:text-[#b8a19a] focus:border-[#f28e67] focus:shadow-[0_0_12px_rgba(242,142,103,0.3)] focus:bg-white"
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            className="p-[14px_16px] max-[480px]:p-[12px_14px] border-2 border-[#e2b5a2] rounded-[10px] text-[15px] max-[480px]:text-[14px] bg-[#f9f3f0] text-[#4a3a30] outline-none transition-all duration-300 ease-in-out font-medium placeholder:text-[#b8a19a] focus:border-[#f28e67] focus:shadow-[0_0_12px_rgba(242,142,103,0.3)] focus:bg-white"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {password && !/(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9])/.test(password) && (
            <div className="text-[#e67e22] text-[12px] -mt-[10px] mb-[10px] text-left">
              Hasło musi zawierać wielką literę, cyfrę i znak specjalny
            </div>
          )}
          <input
            className="p-[14px_16px] max-[480px]:p-[12px_14px] border-2 border-[#e2b5a2] rounded-[10px] text-[15px] max-[480px]:text-[14px] bg-[#f9f3f0] text-[#4a3a30] outline-none transition-all duration-300 ease-in-out font-medium placeholder:text-[#b8a19a] focus:border-[#f28e67] focus:shadow-[0_0_12px_rgba(242,142,103,0.3)] focus:bg-white"
            type="password"
            placeholder="Confirm password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />
          <div className="flex flex-col gap-[12px]">
            <button type="submit" className="w-full p-[14px_24px] bg-[linear-gradient(135deg,#f28e67,#e07247)] text-white border-none rounded-[10px] text-[16px] font-bold cursor-pointer transition-all duration-300 ease-in-out shadow-[0_4px_12px_rgba(242,142,103,0.2)] hover:-translate-y-[2px] hover:shadow-[0_6px_16px_rgba(242,142,103,0.3)] active:translate-y-0">
              Register
            </button>
            <button
              type="button"
              className="w-full p-[14px_24px] bg-[rgba(242,142,103,0.1)] text-[#f28e67] border-2 border-[#f28e67] rounded-[10px] text-[16px] font-bold cursor-pointer transition-all duration-300 ease-in-out hover:bg-[linear-gradient(135deg,#f28e67,#e07247)] hover:text-white hover:-translate-y-[2px] hover:shadow-[0_4px_12px_rgba(242,142,103,0.2)]"
              onClick={onBackToLogin}
            >
              Back to Login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
