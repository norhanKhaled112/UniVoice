import { useNavigate } from "react-router-dom";
import login from "../assets/image/login2.svg";
import {
    faArrowRight,
    faUserGraduate,
    faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

function Login() {
    const navigate = useNavigate();
    const [role, setRole] = useState("Student");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        // 1) تسجيل الدخول من Supabase Auth
        const { data, error: authError } = await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
        });

        if (authError) {
            setError("Invalid email or password. Please check your credentials.");
            setLoading(false);
            return;
        }

        // 2) جلب بروفايل المستخدم (الـ role) من جدول users
        const { data: profile, error: profileError } = await supabase
            .from("users")
            .select("full_name, email, role, university_id, department")
            .eq("id", data.user.id)
            .single();

        if (profileError || !profile) {
            await supabase.auth.signOut();
            setError("Your account has no profile yet. Please contact the administration.");
            setLoading(false);
            return;
        }

        // 3) التأكد إن التاب المختار مطابق للـ role الحقيقي
        const isStaffSide = profile.role === "staff" || profile.role === "admin";
        if (isStaffSide !== (role === "Staff")) {
            await supabase.auth.signOut();
            setError(`This is not a ${role.toLowerCase()} account.`);
            setLoading(false);
            return;
        }

        // 4) حفظ بيانات العرض (للواجهة بس، الأمان الحقيقي في Supabase)
        localStorage.setItem(
            "univoice_user",
            JSON.stringify({
                id: data.user.id,
                name: profile.full_name,
                uniId: profile.university_id,
                email: profile.email,
                department: profile.department,
                role: isStaffSide ? "Staff" : "Student",
            })
        );

        setLoading(false);
        navigate(isStaffSide ? "/staff-dashboard" : "/profile");
    };
    return (
        <div className="flex min-h-screen w-full items-center justify-between py-6">
            <div className="hidden lg:block lg:w-1/2">
                <img src={login} alt="Login" className="h-auto w-full" />
            </div>

            <div className="m-auto flex w-full max-w-md flex-col items-center justify-center rounded-2xl bg-[var(--TextHeroSecondaryFirst)] px-6 py-8 sm:px-10 sm:py-10 lg:w-1/3 lg:max-w-none">
                <p className="text-center text-2xl font-bold text-white sm:text-3xl">
                    Welcome Back
                </p>
                <p className="mt-2 text-center text-sm text-white/80 sm:text-lg">
                    Your campus. Your voice. Sign in with your university account.
                </p>

                <form
                    onSubmit={handleLoginSubmit}
                    className="mt-6 flex w-full flex-col items-center"
                >
                  
                    <div className="mb-5 grid w-full grid-cols-2 gap-2 rounded-xl bg-white/15 p-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setRole("Student");
                                setError("");
                            }}
                            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${role === "Student"
                                    ? "bg-white text-[var(--TextHeroSecondarySecond)] shadow-sm"
                                    : "text-white/85 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FontAwesomeIcon icon={faUserGraduate} />
                            <span>Student</span>
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                setRole("Staff");
                                setError("");
                            }}
                            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold transition-all duration-200 cursor-pointer ${role === "Staff"
                                    ? "bg-white text-[var(--TextHeroSecondarySecond)] shadow-sm"
                                    : "text-white/85 hover:bg-white/10 hover:text-white"
                                }`}
                        >
                            <FontAwesomeIcon icon={faUserTie} />
                            <span>Staff</span>
                        </button>
                    </div>

                    {error && (
                        <p className="mb-4 w-full rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-2 text-center text-xs text-white">
                            {error}
                        </p>
                    )}

                    <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={
                            role === "Staff"
                                ? "Staff University Email"
                                : "Student University Email"
                        }
                        required
                        className="mb-4 h-12 w-full rounded-lg border border-[#adb5bd] bg-transparent px-4 text-white placeholder:text-white/80 focus:border-white focus:outline-none"
                    />
                    <input
                        type="password"
                        name="password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        required
                        className="mb-6 h-12 w-full rounded-lg border border-[#adb5bd] bg-transparent px-4 text-white placeholder:text-white/80 focus:border-white focus:outline-none"
                    />

                                       <button
                        type="submit"
                        disabled={loading}
                        className="group mb-4 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-white font-bold text-[var(--TextHeroSecondarySecond)] transition hover:bg-[#e1d8f7] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <span>{loading ? "Signing in..." : `Login as ${role}`}</span>
                        <FontAwesomeIcon
                            icon={faArrowRight}
                            className="transition-transform duration-300 group-hover:scale-110"
                        />
                    </button>

                    <p className="text-center text-xs text-white/75">
                        Accounts are provided by the university administration.
                    </p>
                </form>
            </div>
        </div>
    );
}

export default Login;