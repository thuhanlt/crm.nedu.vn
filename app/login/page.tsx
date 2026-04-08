'use client';

import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();

  function handleGoogleLogin() {
    const mockUser = {
      id: 'advisor-1',
      full_name: 'Minh Anh',
      role: 'senior_advisor',
      active: true,
      created_at: new Date().toISOString(),
    };
    localStorage.setItem('nedu_user', JSON.stringify(mockUser));
    router.push('/dashboard');
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">🎓</div>
          <h1 className="text-2xl font-bold text-navy" style={{ fontFamily: 'Sora, sans-serif' }}>
            CRM Học Viên
          </h1>
          <p className="text-gray-500 mt-1 text-sm">Nền tảng tư vấn tuyển sinh N-EDU</p>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-100 mb-8" />

        {/* Google Sign-in Button */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 bg-navy text-white font-semibold py-3 px-6 rounded-xl hover:bg-blue-900 transition-colors text-base"
        >
          {/* Google Icon SVG */}
          <svg width="20" height="20" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M47.5 24.5C47.5 22.6 47.34 20.8 47.04 19H24.5V29.44H37.56C36.96 32.44 35.24 34.96 32.7 36.64V43.08H40.44C44.9 38.96 47.5 32.32 47.5 24.5Z" fill="#4285F4"/>
            <path d="M24.5 48C31.04 48 36.54 45.84 40.44 43.08L32.7 36.64C30.54 38.04 27.76 38.88 24.5 38.88C18.18 38.88 12.82 34.72 10.9 29H2.9V35.64C6.78 43.36 15.04 48 24.5 48Z" fill="#34A853"/>
            <path d="M10.9 29C10.42 27.6 10.16 26.12 10.16 24.5C10.16 22.88 10.42 21.4 10.9 20V13.36H2.9C1.06 16.98 0 21.12 0 24.5C0 27.88 1.06 32.02 2.9 35.64L10.9 29Z" fill="#FBBC05"/>
            <path d="M24.5 10.12C28.06 10.12 31.22 11.36 33.7 13.72L40.62 6.8C36.52 2.98 31.04 0.5 24.5 0.5C15.04 0.5 6.78 5.14 2.9 13.36L10.9 20C12.82 14.28 18.18 10.12 24.5 10.12Z" fill="#EA4335"/>
          </svg>
          Đăng nhập bằng Google
        </button>

        {/* Note */}
        <p className="text-center text-xs text-gray-400 mt-6">
          Phase 1: Mock Authentication
        </p>
        <p className="text-center text-xs text-gray-400 mt-1">
          Phase 2: Supabase Auth · Google OAuth
        </p>
      </div>
    </div>
  );
}
