import React, { useState } from "react";
import Button from "../components/Button";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
import logo from "../assets/logo.png";
import pitch from "../assets/futsal-court.svg";
import { Link, useNavigate } from "react-router-dom";
import Logo from "../components/Logo";
import { signInUser, signUpUser } from "../api/userApi";
import { meApi } from "../api/meApi";
import { useAuth } from "../context/AuthContext";
import Footer from "../components/Footer";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-black/30 p-3.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20";
const labelClass =
  "text-xs font-semibold uppercase tracking-wider text-slate-400";
const eyeButtonClass =
  "absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer border-none bg-transparent text-slate-400 hover:text-white";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [toggleButton, setToggleButton] = useState<"login" | "signup">("login");
  const navigate = useNavigate();
  const { setUser } = useAuth();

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
      await signUpUser(formSignUp);
      try {
        setUser(await meApi());
      } catch (err) {
        console.log("Signup succeeded but no active session", err);
      }
      alert("Signup successfully");
      setFormSignUp(signUpInitialValue);
    } catch (err) {
      console.log(err);
      alert("Signup failed");
    }
  };

  // login handler
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await signInUser(formLogin);
      const user = await meApi();
      if (!user) {
        throw new Error("Session was not created");
      }
      setUser(user);
      setFormLogin(loginInitialValue);
      alert("Login successfully");
      navigate("/");
    } catch (err) {
      console.log(err);
      alert("Invalid email or password");
    }
  };

  const tabClass = (active: boolean) =>
    `${
      active
        ? "bg-emerald-400 text-black shadow-sm"
        : "bg-transparent text-slate-400 hover:text-white"
    } w-1/2 cursor-pointer rounded-lg border-none py-2 text-sm font-medium transition`;

  return (
    <div>
      <div className="flex min-h-screen w-full items-center justify-center bg-[#050a08] p-4 sm:p-6">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-[#0a1210] shadow-2xl lg:grid-cols-2">
          {/* left side (hidden on small screens) */}
          <aside className="relative hidden lg:block">
            <img
              src={pitch}
              alt="Futsal pitch"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* to make text readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="absolute inset-0 flex flex-col justify-between p-8 text-left text-white">
              <Logo />
              <div className="max-w-sm">
                <h2 className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Member only perk
                </h2>
                <h1 className="text-3xl font-extrabold text-white">
                  Your pitch is waiting.
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Sign in to book courts faster, manage your upcoming matches,
                  and unlock member-only pricing.
                </p>
              </div>
            </div>
          </aside>

          {/* right side */}
          <main className="flex min-w-0 flex-col items-center justify-center px-6 py-8 sm:px-10">
            {/* logo only on small screens, since the left panel is hidden */}
            <Link to="/" className="lg:hidden">
              <img src={logo} alt="Logo" className="h-10 w-auto" />
            </Link>

            <div className="w-full max-w-md text-white">
              {toggleButton == "login" ? (
                <div className="mb-5">
                  <h1 className="font-semibold text-3xl mb-2 text-white">
                    Welcome Back
                  </h1>
                  <p className="text-slate-400">
                    Sign in to your account to continue booking. Email address
                  </p>
                </div>
              ) : (
                <div className=" mb-5">
                  <h1 className="font-semibold text-2xl text-white">
                    Create Account
                  </h1>
                  <p className="text-slate-400">
                    Register your player profile to <br /> start booking our
                    indoor court.
                  </p>
                </div>
              )}
              <div className="flex items-center gap-1 rounded-xl bg-white/5 p-1 mb-5">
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
                    <p className="text-center text-slate-400">
                      New to FutsalHub?{" "}
                      <span
                        className="cursor-pointer text-emerald-400"
                        onClick={() => setToggleButton("signup")}
                      >
                        Signup now
                      </span>
                    </p>
                    <div className="flex items-center gap-3">
                      <span className="flex-1 border-t border-gray-600"></span>
                      <p className="py-2 text-xs text-center text-neutral-500">
                        JUST BROWSING?
                      </p>
                      <span className="flex-1 border-t border-gray-600"></span>
                    </div>
                    <Link to={"/"}>
                      <Button
                        text="Back to home"
                        className="w-full"
                        variant="secondary"
                      />
                    </Link>
                  </form>
                </div>
              ) : (
                <div>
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
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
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
                              showSignupPassword
                                ? "Hide password"
                                : "Show password"
                            }
                          >
                            {showSignupPassword ? <IoMdEyeOff /> : <IoEye />}
                          </Button>
                        </div>
                      </div>
                      <div className="flex min-w-0 flex-1 flex-col gap-1.5">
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
                    <div className="flex items-center gap-3">
                      <span className="flex-1 border-t border-gray-600"></span>
                      <p className="py-2 text-xs text-center text-neutral-500">
                        JUST BROWSING?
                      </p>
                      <span className="flex-1 border-t border-gray-600"></span>
                    </div>
                    <Link to={"/"}>
                      <Button
                        text="Back to home"
                        className="w-full"
                        variant="secondary"
                      />
                    </Link>
                  </form>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Login;
