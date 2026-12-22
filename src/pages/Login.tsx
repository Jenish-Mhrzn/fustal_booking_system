import React, { useState } from "react";
import Button from "../components/Button";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import logo from "../assets/logo.png";
import { Link } from "react-router-dom";
import axios from "axios";

const inputClass =
  "w-full rounded-xl border border-neutral-300 bg-white p-2.5 text-sm outline-none transition placeholder:text-neutral-400 focus:border-[#0F5C5E] focus:ring-2 focus:ring-[#0F5C5E]/20";
const labelClass = "text-sm font-medium text-neutral-700";
const eyeButtonClass =
  "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none text-neutral-500 hover:text-neutral-800";

const features = [
  "Open daily from 06:00 AM to 10:00 PM",
  "Live date calendar with instant slot status",
  "Best quality indoor turf",
];

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toggleButton, setToggleButton] = useState<"login" | "signup">("login");

  const loginInitialValue = { email: "", password: "" };
  const signUpInitialValue = {
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
  };
  const [formLogin, setFormLogin] = useState(loginInitialValue);
  const [formSignUp, setFormSignUp] = useState(signUpInitialValue);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormLogin((f) => ({ ...f, [name]: value }));
  };

  const handleSignupChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormSignUp((f) => ({ ...f, [name]: value }));
  };

  // signup handler
  const handleSignUp = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formSignUp.password !== formSignUp.confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    try {
      const user = await axios.post("http://localhost:3000/api/users", {
        user: {
          username: formSignUp.username,
          email: formSignUp.email,
          password: formSignUp.password,
          password_confirmation: formSignUp.confirmPassword,
        },
      });
      console.log(user);
      alert("Signup successfully");
      setFormSignUp(signUpInitialValue);
    } catch (err) {
      console.log(err);
    }
  };

  // login handler
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const user = await axios.post("http://localhost:3000/api/users/sign_in", {
        user: {
          email: formLogin.email,
          password: formLogin.password,
        },
      });
      console.log(user);
      alert("Login successfully");
      setFormLogin(loginInitialValue);
    } catch (err) {
      console.log(err);
    }
  };

  const tabClass = (active: boolean) =>
    `${
      active
        ? "bg-white text-neutral-900 shadow-sm"
        : "bg-transparent text-neutral-600 hover:text-neutral-900"
    } w-1/2 cursor-pointer rounded-lg border-none py-2 text-sm font-medium transition`;

  return (
    <div className="flex min-h-screen w-full">
      {/* left side (hidden on small screens) */}
      <aside className="relative hidden w-full max-w-lg flex-col justify-between bg-[#0F5C5E] p-10 text-white lg:flex">
        <Link to="/" className="inline-block">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>

        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium tracking-wide">
            <span className="h-2 w-2 rounded-full bg-emerald-300" />1 Court Open
            · 6:00 – 22:00
          </span>
          <h1 className="mt-5 text-4xl font-semibold leading-tight">
            Step onto the pitch.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/80">
            Check live date availability for our indoor regulation court,
            reserve your hourly slot in seconds, and manage upcoming matches
            from your player desk.
          </p>
          <hr className="my-8 border-white/20" />
          <ul className="space-y-3 text-sm text-white/90">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center justify-between text-xs font-medium uppercase tracking-wider text-white/70">
          <span>1 Regulation Court</span>
          <span>Kathmandu, Nepal</span>
        </div>
      </aside>

      {/* right side */}
      <main className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F7FAF8] px-4 py-10">
        {/* logo only on small screens, since the left panel is hidden */}
        <Link to="/" className="lg:hidden">
          <img src={logo} alt="Logo" className="h-10 w-auto" />
        </Link>

        <div className="my-6 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm sm:p-8">
          {toggleButton == "login" ? (
            <div className="mb-5">
              <h1 className="font-semibold text-2xl">Login Account</h1>
              <p className="text-neutral-700">
                Sign in to book the court or manage club schedules.
              </p>
            </div>
          ) : (
            <div className=" mb-5">
              <h1 className="font-semibold text-2xl">Create Account</h1>
              <p className="text-neutral-700">
                Register your player profile to <br /> start booking our indoor
                court.
              </p>
            </div>
          )}
          <div className="flex items-center gap-1 rounded-xl bg-neutral-200/70 p-1">
            <Button
              type="button"
              className={tabClass(toggleButton === "login")}
              onClick={() => setToggleButton("login")}
              aria-pressed={toggleButton === "login"}
            >
              Log in
            </Button>
            <Button
              type="button"
              className={tabClass(toggleButton === "signup")}
              onClick={() => setToggleButton("signup")}
              aria-pressed={toggleButton === "signup"}
            >
              Create account
            </Button>
          </div>

          {toggleButton === "login" ? (
            <div>
              <div className="mb-6 mt-8">
                <h1 className="text-2xl font-semibold text-neutral-900">
                  Welcome back
                </h1>
                <p className="mt-1 text-sm text-neutral-600">
                  Sign in to book your slot and manage upcoming matches.
                </p>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-email" className={labelClass}>
                    Email address
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    autoComplete="email"
                    name="email"
                    value={formLogin.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="login-password" className={labelClass}>
                    Password
                  </label>
                  <div className="relative">
                    <input
                      id="login-password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="current-password"
                      placeholder="••••••••"
                      name="password"
                      value={formLogin.password}
                      onChange={handleChange}
                      className={`${inputClass} pr-10`}
                    />
                    <Button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className={eyeButtonClass}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                    >
                      {showPassword ? <IoMdEyeOff /> : <IoEye />}
                    </Button>
                  </div>
                </div>
                <Button
                  type="submit"
                  text="Log in"
                  variant="secondary"
                  className="mt-2 w-full"
                />
                <p className="text-center">
                  Don't have accout?{" "}
                  <span
                    className="cursor-pointer text-blue-500"
                    onClick={() => setToggleButton("signup")}
                  >
                    Signup now
                  </span>
                </p>
              </form>
            </div>
          ) : (
            <div>
              <div className="mb-6 mt-8">
                <h1 className="text-2xl font-semibold text-neutral-900">
                  Create an account
                </h1>
                <p className="mt-1 text-sm text-neutral-600">
                  Sign up to reserve hourly slots and track your matches.
                </p>
              </div>
              <form onSubmit={handleSignUp} className="space-y-4">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="signup-username" className={labelClass}>
                    Username
                  </label>
                  <input
                    id="signup-username"
                    type="text"
                    autoComplete="text"
                    placeholder="John Doe"
                    name="username"
                    value={formSignUp.username}
                    onChange={handleSignupChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="signup-email" className={labelClass}>
                    Email address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    autoComplete="email"
                    placeholder="alex@example.com"
                    name="email"
                    value={formSignUp.email}
                    onChange={handleSignupChange}
                    className={inputClass}
                  />
                </div>
                <div className="flex gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="signup-password" className={labelClass}>
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-password"
                        type={showSignupPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="••••••••"
                        name="password"
                        value={formSignUp.password}
                        onChange={handleSignupChange}
                        className={`${inputClass} pr-10`}
                      />
                      <Button
                        type="button"
                        onClick={() =>
                          setShowSignupPassword(!showSignupPassword)
                        }
                        className={eyeButtonClass}
                        aria-label={
                          showSignupPassword ? "Hide password" : "Show password"
                        }
                      >
                        {showSignupPassword ? <IoMdEyeOff /> : <IoEye />}
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="signup-confirm-password"
                      className={labelClass}
                    >
                      Confirm password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-confirm-password"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder="••••••••"
                        name="confirmPassword"
                        value={formSignUp.confirmPassword}
                        onChange={handleSignupChange}
                        className={`${inputClass} pr-10`}
                      />
                      <Button
                        type="button"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                        className={eyeButtonClass}
                        aria-label={
                          showConfirmPassword
                            ? "Hide confirm password"
                            : "Show confirm password"
                        }
                      >
                        {showConfirmPassword ? <IoMdEyeOff /> : <IoEye />}
                      </Button>
                    </div>
                  </div>
                </div>
                <Button
                  type="submit"
                  text="Sign up"
                  variant="secondary"
                  className="mt-2 w-full"
                />
              </form>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Login;
