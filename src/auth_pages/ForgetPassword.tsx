import { useState } from "react";

interface ForgotPasswordProps {
  goToLogin: () => void;
}

export default function ForgotPassword({ goToLogin }: ForgotPasswordProps) {
  const [email, setEmail] = useState("");

  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setMessage("Password reset link sent.");
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
        <h2 className="text-4xl font-bold">Forgot Password</h2>

        {message && <p className="text-green-600">{message}</p>}

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-3 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="w-full bg-blue-600 text-white p-3 rounded">
          Send Reset Link
        </button>

        <button type="button" onClick={goToLogin} className="text-blue-600">
          Back to Login
        </button>
      </form>
    </div>
  );
}
