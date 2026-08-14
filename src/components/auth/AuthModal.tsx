import React, { useState, useEffect } from 'react';
import { 
  X, Rocket, ShieldCheck, User, Mail, Lock, Key, ArrowRight, Sparkles, GraduationCap, School, CheckCircle2, AlertCircle 
} from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRole?: 'student' | 'admin';
  initialMode?: 'login' | 'signup';
}

export interface RegisteredUser {
  name: string;
  email: string;
  password?: string;
  role: 'student' | 'admin';
  school: string;
  classGrade: string;
  createdAt: string;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialRole = 'student',
  initialMode = 'login'
}) => {
  const { loginUser } = useGame();
  const [role, setRole] = useState<'student' | 'admin'>(initialRole);
  const [mode, setMode] = useState<'login' | 'signup' | 'forgot_password'>(initialMode);
  const [rememberMe, setRememberMe] = useState(true);

  // Forgot Password Flow States
  const [resetEmail, setResetEmail] = useState('');
  const [forgotStep, setForgotStep] = useState<1 | 2 | 3>(1);
  const [generatedCode, setGeneratedCode] = useState('');
  const [enteredCode, setEnteredCode] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Form Fields
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [school, setSchool] = useState('');
  const [grade, setGrade] = useState('');
  const [adminCode, setAdminCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Helper to retrieve registered users from localStorage
  const getRegisteredUsers = (): RegisteredUser[] => {
    try {
      const stored = localStorage.getItem('startupsage_registered_users');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  };

  // Helper to retrieve last remembered account
  const getRememberedAccount = (): RegisteredUser | null => {
    try {
      const saved = localStorage.getItem('startupsage_remembered_account');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  // Helper to save a registered user to localStorage
  const saveRegisteredUser = (newUser: RegisteredUser) => {
    try {
      const users = getRegisteredUsers();
      const filtered = users.filter(u => u.email.toLowerCase() !== newUser.email.toLowerCase());
      filtered.push(newUser);
      localStorage.setItem('startupsage_registered_users', JSON.stringify(filtered));
    } catch (err) {
      console.error('Error saving user to localStorage:', err);
    }
  };

  // Helper to save remembered account
  const saveRememberedAccount = (user: RegisteredUser) => {
    try {
      localStorage.setItem('startupsage_remembered_account', JSON.stringify(user));
    } catch (err) {
      console.error('Error saving remembered account:', err);
    }
  };

  // Auto-load remembered credentials on open or mode/role change
  useEffect(() => {
    if (isOpen) {
      const activeRole = initialRole;
      setRole(activeRole);
      setMode(initialMode);
      setError(null);
      setSuccessMsg(null);

      const users = getRegisteredUsers().filter(u => u.role === activeRole);
      const lastAccount = getRememberedAccount();

      // Find best matching candidate of target role
      const candidate = (lastAccount && lastAccount.role === activeRole) ? lastAccount : users[0];

      if (candidate) {
        setEmail(candidate.email || '');
        setPassword(candidate.password || '');
        setName(candidate.name || '');
        setSchool(candidate.school || '');
        setGrade(candidate.classGrade || '');
      } else {
        setName('');
        setEmail('');
        setPassword('');
        setSchool('');
        setGrade('');
      }
    }
  }, [isOpen, initialRole, initialMode]);

  if (!isOpen) return null;

  const handleEmailChange = (val: string) => {
    setEmail(val);
    setError(null);
    const users = getRegisteredUsers().filter(u => u.role === role);
    const matched = users.find(u => u.email.toLowerCase() === val.trim().toLowerCase());
    if (matched) {
      if (matched.password) setPassword(matched.password);
      if (matched.name) setName(matched.name);
      if (matched.school) setSchool(matched.school);
      if (matched.classGrade) setGrade(matched.classGrade);
    }
  };

  const handleSelectSavedUser = (user: RegisteredUser) => {
    setRole(user.role);
    setEmail(user.email);
    setPassword(user.password || '');
    setName(user.name);
    setSchool(user.school);
    setGrade(user.classGrade);
    setError(null);

    saveRememberedAccount(user);
    loginUser(user.name, user.email, user.role, user.school, user.classGrade);
    onClose();
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMsg(null);

    const emailVal = resetEmail.trim().toLowerCase();

    if (forgotStep === 1) {
      if (!emailVal) {
        setError('Please enter your email address.');
        return;
      }
      const users = getRegisteredUsers();
      const userExists = users.some(u => u.email.toLowerCase() === emailVal);

      if (!userExists) {
        setError('No account found with this email address.');
        return;
      }

      // Generate verification code
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedCode(code);
      setForgotStep(2);
      setSuccessMsg(`Simulated OTP code sent to ${emailVal}.`);
    } 
    else if (forgotStep === 2) {
      if (!enteredCode.trim()) {
        setError('Please enter the 6-digit verification code.');
        return;
      }
      if (enteredCode.trim() !== generatedCode) {
        setError('Incorrect verification code. Please try again.');
        return;
      }
      setForgotStep(3);
      setSuccessMsg('Code verified! Set your new password below.');
    } 
    else if (forgotStep === 3) {
      const passVal = newPassword.trim();
      if (!passVal) {
        setError('Please enter your new password.');
        return;
      }
      if (passVal.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
      }

      const users = getRegisteredUsers();
      const updatedUsers = users.map(u => {
        if (u.email.toLowerCase() === emailVal) {
          return { ...u, password: passVal };
        }
        return u;
      });
      localStorage.setItem('startupsage_registered_users', JSON.stringify(updatedUsers));

      // Also update remembered account
      const remembered = getRememberedAccount();
      if (remembered && remembered.email.toLowerCase() === emailVal) {
        saveRememberedAccount({ ...remembered, password: passVal });
      }

      // Pre-fill login credentials
      setEmail(resetEmail);
      setPassword(passVal);

      setSuccessMsg('Password changed successfully! You can now log in.');
      setTimeout(() => {
        setMode('login');
        setForgotStep(1);
        setResetEmail('');
        setEnteredCode('');
        setNewPassword('');
        setSuccessMsg(null);
      }, 1500);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'forgot_password') {
      handleForgotPasswordSubmit(e);
      return;
    }
    setError(null);
    setSuccessMsg(null);

    const trimmedEmail = email.trim().toLowerCase();
    const trimmedPassword = password.trim();

    if (!trimmedEmail) {
      setError('Please enter your email address.');
      return;
    }

    if (!trimmedPassword) {
      setError('Please enter your password.');
      return;
    }

    // SIGN UP FLOW
    if (mode === 'signup') {
      const trimmedName = name.trim();
      const trimmedSchool = school.trim() || 'StartupSage Virtual Academy';
      const trimmedGrade = grade.trim() || (role === 'admin' ? 'Director' : 'Class 8');

      if (!trimmedName) {
        setError('Please enter your full name.');
        return;
      }

      if (role === 'admin' && adminCode.trim().toUpperCase() !== 'SAGE-ADMIN-2026') {
        setError('Invalid School Access Code. Enter SAGE-ADMIN-2026 for Educator Access.');
        return;
      }

      // Check if user already exists
      const existingUsers = getRegisteredUsers();
      const userExists = existingUsers.some(u => u.email.toLowerCase() === trimmedEmail);

      if (userExists) {
        // If account exists, update password and log in automatically!
        const existingUser = existingUsers.find(u => u.email.toLowerCase() === trimmedEmail)!;
        const updatedUser: RegisteredUser = {
          ...existingUser,
          name: trimmedName || existingUser.name,
          password: trimmedPassword,
          role: role,
          school: trimmedSchool,
          classGrade: trimmedGrade
        };
        saveRegisteredUser(updatedUser);
        if (rememberMe) {
          saveRememberedAccount(updatedUser);
        }

        setSuccessMsg(`Welcome back, ${trimmedName}! Logging in...`);
        setTimeout(() => {
          loginUser(trimmedName, trimmedEmail, role, trimmedSchool, trimmedGrade);
          onClose();
        }, 500);
        return;
      }

      // Register new user account
      const newUser: RegisteredUser = {
        name: trimmedName,
        email: trimmedEmail,
        password: trimmedPassword,
        role: role,
        school: trimmedSchool,
        classGrade: trimmedGrade,
        createdAt: new Date().toISOString()
      };

      saveRegisteredUser(newUser);
      if (rememberMe) {
        saveRememberedAccount(newUser);
      }

      setSuccessMsg(`Account created for ${trimmedName}! Logging in...`);

      setTimeout(() => {
        loginUser(trimmedName, trimmedEmail, role, trimmedSchool, trimmedGrade);
        onClose();
      }, 500);
      return;
    }

    // LOGIN FLOW
    if (mode === 'login') {
      const registeredUsers = getRegisteredUsers();
      const matchedUser = registeredUsers.find(u => u.email.toLowerCase() === trimmedEmail);

      if (matchedUser) {
        if (matchedUser.password && matchedUser.password !== trimmedPassword) {
          setError('Incorrect password. Please try again.');
          return;
        }

        const updatedUser: RegisteredUser = {
          ...matchedUser,
          password: trimmedPassword || matchedUser.password
        };
        saveRegisteredUser(updatedUser);
        if (rememberMe) {
          saveRememberedAccount(updatedUser);
        }

        loginUser(
          matchedUser.name,
          matchedUser.email,
          matchedUser.role,
          matchedUser.school,
          matchedUser.classGrade
        );
        onClose();
        return;
      }

      // If user is logging in with a new email, auto-register & save account credentials
      const derivedName = name.trim() || (role === 'admin' ? 'School Director' : 'Student Founder');
      const derivedSchool = school.trim() || 'StartupSage Academy';
      const derivedGrade = grade.trim() || (role === 'admin' ? 'Admin Director' : 'Class 8');

      const newUser: RegisteredUser = {
        name: derivedName,
        email: trimmedEmail,
        password: trimmedPassword,
        role: role,
        school: derivedSchool,
        classGrade: derivedGrade,
        createdAt: new Date().toISOString()
      };

      saveRegisteredUser(newUser);
      if (rememberMe) {
        saveRememberedAccount(newUser);
      }

      loginUser(derivedName, trimmedEmail, role, derivedSchool, derivedGrade);
      onClose();
    }
  };

  const handleQuickDemoLogin = () => {
    const demoUser: RegisteredUser = role === 'admin'
      ? {
          name: 'Dr. Sunita Rao',
          email: 'admin@dps.edu.in',
          password: 'password123',
          role: 'admin',
          school: 'Delhi Public School',
          classGrade: 'Admin Director',
          createdAt: new Date().toISOString()
        }
      : {
          name: 'Aarav Sharma',
          email: 'aarav.student@school.edu',
          password: 'password123',
          role: 'student',
          school: 'Delhi Public School',
          classGrade: 'Class 8',
          createdAt: new Date().toISOString()
        };

    saveRegisteredUser(demoUser);
    saveRememberedAccount(demoUser);
    loginUser(demoUser.name, demoUser.email, demoUser.role, demoUser.school, demoUser.classGrade);
    onClose();
  };

  const savedUsersList = getRegisteredUsers().filter(u => u.role === role);

  const inputClass = "w-full pl-10 pr-4 py-3.5 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-sm font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-550 transition-all shadow-inner";
  const inputClassNoIcon = "w-full px-4 py-3.5 bg-slate-900/60 border border-slate-800/80 rounded-2xl text-sm font-semibold text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-555 transition-all shadow-inner";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-slate-950 rounded-[32px] shadow-2xl border border-slate-900/80 text-white">
        
        {/* Modal Header (Dark Premium) */}
        <div className="bg-gradient-to-b from-indigo-950/30 via-slate-950 to-slate-950 p-8 text-white relative border-b border-slate-900/50">
          <button
            onClick={onClose}
            className="absolute top-6 right-6 text-slate-400 hover:text-white p-1.5 rounded-full hover:bg-slate-900 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Sliding Pill Mode Switcher (like standard iOS toggles) */}
          {mode !== 'forgot_password' && (
            <div className="mb-8">
              <div className="relative flex p-1 bg-slate-900/80 rounded-full border border-slate-800/60 w-44 mx-auto select-none">
                {/* Sliding background pill */}
                <div
                  className="absolute top-1 bottom-1 left-1 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full shadow-lg transition-all duration-300 ease-out"
                  style={{
                    width: 'calc(50% - 4px)',
                    transform: mode === 'login' ? 'translateX(0)' : 'translateX(100%)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => { setMode('login'); setError(null); }}
                  className={`relative z-10 w-1/2 text-center py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer ${
                    mode === 'login' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => { setMode('signup'); setError(null); }}
                  className={`relative z-10 w-1/2 text-center py-1.5 text-xs font-black transition-colors duration-200 cursor-pointer ${
                    mode === 'signup' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sign Up
                </button>
              </div>
            </div>
          )}

          {/* Dynamic Welcome Heading */}
          <div className="space-y-1.5 text-left animate-in fade-in slide-in-from-bottom-2 duration-300 mt-2">
            <h2 className="text-3xl font-black font-display tracking-tight text-white">
              {mode === 'login' ? 'Welcome back' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
            </h2>
            <p className="text-sm text-slate-400 font-medium">
              {mode === 'login' ? 'Sign in to continue' : mode === 'signup' ? 'Sign up to get started' : 'Enter your email to recover your account'}
            </p>
          </div>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-8 space-y-5 bg-slate-950">
          
          {error && (
            <div className="bg-red-955/60 text-red-300 text-xs p-4 rounded-2xl border border-red-900/60 font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="bg-emerald-955/60 text-emerald-300 text-xs p-4 rounded-2xl border border-emerald-900/60 font-semibold flex items-center gap-2 animate-in fade-in slide-in-from-top-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {mode !== 'forgot_password' && (
            <>
              {/* Name Field (Sign Up Mode) */}
              {mode === 'signup' && (
                <div className="animate-in fade-in duration-200 space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    {role === 'admin' ? 'Educator Full Name *' : 'Student Full Name *'}
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                    <input
                      type="text"
                      required
                      placeholder={role === 'admin' ? 'Dr. Sunita Rao' : 'Enter your name (e.g. Priya Sharma)'}
                      value={name}
                      onChange={e => setName(e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {/* School Name & Details (Sign Up Mode) */}
              {mode === 'signup' && (
                <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-200">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">School Name</label>
                    <div className="relative">
                      <School className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                      <input
                        type="text"
                        placeholder="e.g. Delhi Public School"
                        value={school}
                        onChange={e => setSchool(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      {role === 'admin' ? 'Role Title' : 'Class / Grade'}
                    </label>
                    <input
                      type="text"
                      placeholder={role === 'admin' ? 'Principal / Teacher' : 'Class 8-A'}
                      value={grade}
                      onChange={e => setGrade(e.target.value)}
                      className={inputClassNoIcon}
                    />
                  </div>
                </div>
              )}

              {/* Admin Verification Code (Admin Sign Up Mode Only) */}
              {role === 'admin' && mode === 'signup' && (
                <div className="animate-in fade-in duration-200 space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    School Access Code
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                    <input
                      type="text"
                      placeholder="SAGE-ADMIN-2026"
                      value={adminCode}
                      onChange={e => setAdminCode(e.target.value)}
                      className={`${inputClass} uppercase`}
                    />
                  </div>
                  <span className="text-[10px] text-slate-550 font-bold block mt-1">Use access code: SAGE-ADMIN-2026</span>
                </div>
              )}

              {/* Email Address */}
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {role === 'admin' ? 'Institutional Email *' : 'Student Email / ID *'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                  <input
                    type="email"
                    required
                    placeholder={role === 'admin' ? 'admin@school.edu.in' : 'student@school.edu'}
                    value={email}
                    onChange={e => handleEmailChange(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">Password *</label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setMode('forgot_password');
                        setForgotStep(1);
                        setResetEmail(email || '');
                        setError(null);
                        setSuccessMsg(null);
                      }}
                      className="text-xs font-black text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
                    >
                      Forgot Password?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2 mt-4"
              >
                <span>
                  {mode === 'login'
                    ? `Sign In`
                    : `Sign Up`
                  }
                </span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>

              {/* Quick Demo Options (OAuth Button Styling) */}
              <div className="pt-5 border-t border-slate-900/60 flex flex-col gap-2">
                <span className="text-[10px] text-center font-black text-slate-500 uppercase tracking-widest">Or continue with Demo</span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleQuickDemoLogin}
                    className="w-full py-3 px-4 bg-slate-900/60 hover:bg-slate-850 border border-slate-800/80 text-white rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:-translate-y-0.5"
                  >
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <span>Demo Student</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRole('admin');
                      handleQuickDemoLogin();
                    }}
                    className="w-full py-3 px-4 bg-slate-900/60 hover:bg-slate-850 border border-slate-800/80 text-white rounded-2xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md hover:-translate-y-0.5"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Demo Educator</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {mode === 'forgot_password' && (
            <div className="space-y-5 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-slate-900 pb-3">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Reset Account Password
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setForgotStep(1);
                    setError(null);
                    setSuccessMsg(null);
                  }}
                  className="text-xs font-bold text-indigo-400 hover:text-indigo-300 transition cursor-pointer"
                >
                  Back to Login
                </button>
              </div>

              {/* Step 1: Input Email */}
              {forgotStep === 1 && (
                <div className="space-y-4">
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                    Enter the email address associated with your StartupSage account. We will send a simulated verification OTP code to reset your password.
                  </p>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                      <input
                        type="email"
                        required
                        placeholder="student@school.edu"
                        value={resetEmail}
                        onChange={e => setResetEmail(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2 mt-2"
                  >
                    <span>Send Reset OTP Code</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}

              {/* Step 2: Verification Code Entry */}
              {forgotStep === 2 && (
                <div className="space-y-5">
                  {/* Simulated Mail Inbox Notification */}
                  <div className="bg-indigo-950/40 p-4 rounded-2xl border border-indigo-900/60 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-2 text-xs font-bold text-indigo-300">
                      <Mail className="w-4 h-4 text-indigo-400 animate-bounce" />
                      <span>Simulated Email Notification!</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed font-semibold">
                      To: <span className="text-white font-bold">{resetEmail}</span>
                    </p>
                    <div className="bg-slate-900/60 p-3 rounded-xl border border-indigo-955 text-center space-y-1.5 shadow-sm animate-pulse">
                      <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-wider">Verification OTP Code</span>
                      <span className="text-2xl font-black text-indigo-400 tracking-widest">{generatedCode}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Enter 6-Digit OTP Code *
                    </label>
                    <div className="relative">
                      <Key className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                      <input
                        type="text"
                        maxLength={6}
                        required
                        placeholder="123456"
                        value={enteredCode}
                        onChange={e => setEnteredCode(e.target.value)}
                        className={`${inputClass} tracking-widest text-center text-lg font-bold`}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Verify Code</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}

              {/* Step 3: Choose New Password */}
              {forgotStep === 3 && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      New Password *
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
                      <input
                        type="password"
                        required
                        placeholder="••••••••"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-2xl font-black text-white bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-600 hover:to-blue-700 active:scale-[0.98] transition-all shadow-lg shadow-indigo-500/20 cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Confirm & Reset Password</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </button>
                </div>
              )}
            </div>
          )}

        </form>

      </div>
    </div>
  );
};


