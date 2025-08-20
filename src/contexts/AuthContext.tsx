import { useEffect, useState, useRef } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "../utils/supabaseClient";
import { AuthContext } from "../hooks/useAuth";
import type { Profile } from "../types/profile";

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const isInitialized = useRef(false);

  // 프로필 정보 가져오기
  const fetchProfile = async (userId: string) => {
    const { data, error: _error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();

    if (!_error && data) {
      setProfile(data);
    } else {
      setProfile(null);
    }
  };

  useEffect(() => {
    if (isInitialized.current) return; // 이미 초기화된 경우 중복 실행 방지

    const getSession = async () => {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      setSession(session);
      setUser(session?.user ?? null);

      if (session?.user) {
        await fetchProfile(session.user.id);
      }
      if (error) {
        setSession(null);
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
      isInitialized.current = true;
    };

    getSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      async (_event, session) => {
        // 초기화 중이면 getSession에서 처리하므로 여기서는 무시
        if (!isInitialized.current) {
          return;
        }

        setSession(session);
        setUser(session?.user ?? null);

        if (session?.user) {
          await fetchProfile(session.user.id);
        } else {
          setProfile(null);
        }
        // 초기 로딩은 getSession에서만 처리, authStateChange에서는 loading 상태 변경하지 않음
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // 닉네임 업데이트 함수
  const updateProfile = async (nickname: string) => {
    if (!user) {
      return { error: "로그인이 필요합니다." };
    }

    const { error } = await supabase
      .from("profiles")
      .update({ nickname })
      .eq("id", user.id);

    if (error) {
      return { error: error.message };
    }

    // 로컬 상태 업데이트
    if (profile) {
      setProfile({ ...profile, nickname });
    }

    return { error: null };
  };

  // 비밀번호 업데이트 함수
  const updatePassword = async (password: string) => {
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  };

  const value = {
    session,
    user,
    profile,
    loading,
    updateProfile,
    updatePassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {loading ? (
        <div className="min-h-screen bg-white flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600">로딩 중...</p>
          </div>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};
