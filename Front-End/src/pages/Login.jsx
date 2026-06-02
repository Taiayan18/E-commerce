import { Link } from "react-router-dom";
const Login = () => (
  <section className="max-w-md mx-auto px-4 py-16">
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-soft">
      <h1 className="text-3xl font-black">Login</h1>
      <p className="text-slate-500 mt-2">Welcome back to Zenvy.</p>
      <form className="grid gap-4 mt-6">
        <input
          className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          placeholder="Email"
        />
        <input
          className="px-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
          placeholder="Password"
          type="password"
        />
        <button className="py-3 rounded-2xl bg-blue-600 text-white font-bold">
          Login
        </button>
      </form>
      <p className="text-sm mt-5">
        No account?{" "}
        <Link to="/register" className="text-blue-600 font-bold">
          Register
        </Link>
      </p>
    </div>
  </section>
);
export default Login;
