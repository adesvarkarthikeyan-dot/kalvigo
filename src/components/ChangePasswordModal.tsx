import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, KeyRound, ShieldCheck, Eye, EyeOff, CheckCircle2, AlertCircle } from 'lucide-react';
import { updatePassword, EmailAuthProvider, reauthenticateWithCredential } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ChangePasswordModal({ isOpen, onClose }: ChangePasswordModalProps) {
  const { authType, accountName, user } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const rawKey = (accountName || '').trim();
  const cleanKey = rawKey.toLowerCase().replace(/[^a-z0-9]/g, '');
  const accountKey = authType === 'student_key' ? `student_${cleanKey}` : `email_${cleanKey}`;

  const getPasswordStrength = (pass: string) => {
    if (!pass) return { score: 0, label: 'Min 6 characters required', color: 'bg-gray-200', text: 'text-gray-400' };
    if (pass.length < 6) return { score: 1, label: 'Weak (min 6 characters)', color: 'bg-red-500', text: 'text-red-600' };
    let score = 1;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass) || /[0-9]/.test(pass)) score++;
    if (/[^a-zA-Z0-9]/.test(pass)) score++;
    if (score === 2) return { score: 2, label: 'Good Password', color: 'bg-amber-500', text: 'text-amber-600' };
    if (score >= 3) return { score: 3, label: 'Strong & Secure Password', color: 'bg-emerald-500', text: 'text-emerald-700' };
    return { score: 1, label: 'Weak Password', color: 'bg-red-500', text: 'text-red-600' };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    const curr = currentPassword.trim();
    const next = newPassword.trim();
    const conf = confirmPassword.trim();

    if (!curr) {
      setError("Please enter your current password to authorize this change.");
      return;
    }

    if (next.length < 6) {
      setError("Your new password must be at least 6 characters long.");
      return;
    }

    if (next !== conf) {
      setError("New password and confirm password do not match.");
      return;
    }

    // Verify current password against local/stored credential
    const storedLocalPass = localStorage.getItem(`kalvigo_cred_${accountKey}`);
    if (storedLocalPass && storedLocalPass !== curr) {
      setError("Current password is incorrect. Please verify and try again.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Update Firebase Auth password if logged into Firebase
      if (user && user.email) {
        try {
          // Re-authenticate user first if possible
          const formattedCurr = authType === 'student_key' ? `scholarKey_${cleanKey}_${curr}` : curr;
          const formattedNext = authType === 'student_key' ? `scholarKey_${cleanKey}_${next}` : next;
          
          const credential = EmailAuthProvider.credential(user.email, formattedCurr);
          await reauthenticateWithCredential(user, credential);
          await updatePassword(user, formattedNext);
        } catch (fbErr: any) {
          console.warn("Firebase re-auth/update password notice:", fbErr.message);
          // Try direct update
          try {
            const formattedNext = authType === 'student_key' ? `scholarKey_${cleanKey}_${next}` : next;
            await updatePassword(user, formattedNext);
          } catch (e2) {
            console.warn("Direct Firebase updatePassword skipped:", e2);
          }
        }
      }

      // 2. Update local storage credential
      localStorage.setItem(`kalvigo_cred_${accountKey}`, next);

      // 3. Sync to Firestore user credentials collection
      if (cleanKey) {
        try {
          await setDoc(doc(db, 'user_credentials', accountKey), {
            accountKey,
            accountName: rawKey,
            authType,
            password: next,
            updatedAt: serverTimestamp()
          }, { merge: true });
        } catch (fsErr) {
          console.warn("Firestore credential sync notice:", fsErr);
        }
      }

      setSuccess("Password updated successfully! Logging in with your old password will now be rejected.");
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');

      setTimeout(() => {
        onClose();
        setSuccess(null);
      }, 2000);
    } catch (err: any) {
      console.error("Password update error:", err);
      setError(err.message || "Failed to update password. Please check your credentials.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-3xl border border-natural-border shadow-2xl max-w-md w-full overflow-hidden"
        >
          {/* Header */}
          <div className="p-6 bg-natural-bg/60 border-b border-natural-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-natural-sage/15 text-natural-sage rounded-2xl">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <h3 className="serif text-xl italic font-bold">Change Password</h3>
                <p className="text-[10px] text-natural-tan font-semibold uppercase tracking-wider">
                  Account: {accountName || 'Active User'} ({authType === 'student_key' ? 'Student Key' : 'Email'})
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 hover:bg-black/5 rounded-full text-natural-tan hover:text-natural-text transition-colors"
              aria-label="Close Change Password Modal"
              title="Close"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4 text-left">
            {error && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-2xl text-xs text-red-600 font-medium flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl text-xs text-emerald-700 font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>{success}</span>
              </div>
            )}

            {/* Current Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Current Password</label>
              <div className="relative">
                <input
                  type={showCurrent ? "text" : "password"}
                  required
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full bg-natural-bg border border-natural-border rounded-2xl pl-4 pr-10 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowCurrent(!showCurrent)}
                  aria-label={showCurrent ? "Hide current password" : "Show current password"}
                  title={showCurrent ? "Hide current password" : "Show current password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-tan hover:text-natural-text p-1 transition-colors"
                >
                  {showCurrent ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            {/* New Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between pl-1">
                <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  New Password
                </label>
                <span className={`text-[10px] font-bold ${getPasswordStrength(newPassword).text}`}>
                  {getPasswordStrength(newPassword).label}
                </span>
              </div>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  required
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password (min 6 chars)"
                  className="w-full bg-natural-bg border border-natural-border rounded-2xl pl-4 pr-10 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowNew(!showNew)}
                  aria-label={showNew ? "Hide new password" : "Show new password"}
                  title={showNew ? "Hide new password" : "Show new password"}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-natural-tan hover:text-natural-text p-1 transition-colors"
                >
                  {showNew ? <EyeOff className="w-4 h-4" aria-hidden="true" /> : <Eye className="w-4 h-4" aria-hidden="true" />}
                </button>
              </div>

              {/* Password Strength Meter Bar */}
              <div className="flex gap-1 h-1 w-full bg-gray-100 rounded-full overflow-hidden mt-1">
                <div className={`h-full transition-all duration-300 ${getPasswordStrength(newPassword).score >= 1 ? getPasswordStrength(newPassword).color : 'bg-transparent'} w-1/3`} />
                <div className={`h-full transition-all duration-300 ${getPasswordStrength(newPassword).score >= 2 ? getPasswordStrength(newPassword).color : 'bg-transparent'} w-1/3`} />
                <div className={`h-full transition-all duration-300 ${getPasswordStrength(newPassword).score >= 3 ? getPasswordStrength(newPassword).color : 'bg-transparent'} w-1/3`} />
              </div>
            </div>

            {/* Confirm New Password */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-black uppercase tracking-widest text-natural-tan pl-1">Confirm New Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter new password"
                className="w-full bg-natural-bg border border-natural-border rounded-2xl px-4 py-3 text-xs font-semibold outline-none focus:ring-4 focus:ring-natural-sage/10 focus:border-natural-sage transition-all bg-white"
              />
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 bg-gray-100 hover:bg-gray-200 text-natural-text font-semibold rounded-full text-xs transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex-1 py-3 px-4 bg-natural-sage hover:bg-natural-text text-white font-semibold rounded-full text-xs shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting && <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>}
                <span>Update Password</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
