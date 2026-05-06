import { signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "../lib/firebase";

export default function Login() {
  const login = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
      alert("Login failed. Check console.");
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">
      <button
        onClick={login}
        className="px-6 py-3 bg-blue-600 text-white rounded-xl"
      >
        Login with Google
      </button>
    </div>
  );
}
