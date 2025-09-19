import { useState } from "react";
import { auth } from "../firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";

function AuthForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignup, setIsSignup] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();

    try {
      if (isSignup) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm mx-auto mt-16">
      <h2 className="text-2xl font-bold mb-4 text-center text-[#5c4a1a]">
        {isSignup ? "Create Account" : "Welcome Back"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="w-full border border-gray-300 p-2 rounded"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border border-gray-300 p-2 rounded"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-[#b58900] text-white py-2 rounded hover:opacity-90 transition"
        >
          {isSignup ? "Sign Up" : "Login"}
        </button>
      </form>

      <p className="mt-4 text-sm text-center">
        {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
        <button
          className="text-[#b58900] font-medium hover:underline"
          onClick={() => setIsSignup(!isSignup)}
        >
          {isSignup ? "Login here" : "Sign up here"}
        </button>
      </p>
    </div>
  );
}

export default AuthForm;
