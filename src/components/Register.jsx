import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addUser } from "../features/AuthSlice";

const Register = ({ setToggle }) => {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addUser(data));
    localStorage.setItem("user", JSON.stringify(data));
    alert("Account created");
  };

  return (
  <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-linear-to-br from-blue via-green-900 to-gray-800">
      {/* decorative gradient blobs */}
      <div className="absolute -left-40 -top-40 w-96 h-96 rounded-full bg-black/5 blur-3xl transform rotate-12" aria-hidden />
      <div className="absolute -right-32 -bottom-40 w-80 h-80 rounded-full bg-blue/3 blur-2xl opacity-30" aria-hidden />

      <div className="w-full max-w-md px-6 py-8">
        <div className="mx-auto max-w-md bg-purple/60 backdrop-blur-md px-8 py-10 rounded-3xl ring-1 ring-white/10 shadow-2xl">
          <h2 className="text-white text-3xl font-semibold mb-1">Create account</h2>
          <p className="text-slate-300 mb-7">Sign up to get started</p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="text-slate-300 block mb-2 text-sm">Full Name</label>
              <input
                type="text"
                {...register("fullname", { required: "Full name is required" })}
                className={`w-full bg-transparent border-b border-slate-600 py-2 placeholder-slate-400 text-white focus:outline-none focus:border-white transition shadow-sm focus:shadow-[0_8px_30px_rgba(255,255,255,0.04)] ${
                  errors.fullname ? "border-red-500" : ""
                }`}
                placeholder="John Doe"
              />
              {errors.fullname && (
                <p className="text-red-400 text-xs mt-1">{errors.fullname.message}</p>
              )}
            </div>

            <div>
              <label className="text-slate-300 block mb-2 text-sm">Email</label>
              <input
                type="email"
                {...register("email", { required: "Email is required" })}
                className={`w-full bg-transparent border-b border-slate-600 py-2 placeholder-slate-400 text-white focus:outline-none focus:border-white transition shadow-sm focus:shadow-[0_8px_30px_rgba(255,255,255,0.04)] ${
                  errors.email ? "border-red-500" : ""
                }`}
                placeholder="email@example.com"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="text-slate-300 block mb-2 text-sm">Phone Number</label>
              <input
                type="tel"
                {...register("phone")}
                className="w-full bg-transparent border-b border-slate-600 py-2 placeholder-slate-400 text-white focus:outline-none focus:border-white transition shadow-sm"
                placeholder="(123) 456-7890"
              />
            </div>

            <div>
              <label className="text-slate-300 block mb-2 text-sm">Password</label>
              <input
                type="password"
                {...register("password", {
                  required: "Password is required",
                  minLength: { value: 6, message: "At least 6 characters" },
                })}
                className={`w-full bg-transparent border-b border-slate-600 py-2 placeholder-slate-400 text-white focus:outline-none focus:border-white transition shadow-sm focus:shadow-[0_8px_30px_rgba(255,255,255,0.04)] ${
                  errors.password ? "border-red-500" : ""
                }`}
                placeholder="********"
              />
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="w-full mt-4 bg-white rounded-full py-3 text-black font-semibold shadow-md hover:scale-[0.997] transition-transform">
              Sign Up
            </button>
          </form>

          <p className="text-center text-slate-300 text-sm mt-6">
            Already have an account?{' '}
            <button onClick={() => setToggle((p) => !p)} className="underline text-white font-medium">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
