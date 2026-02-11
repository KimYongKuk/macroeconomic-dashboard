-- ============================================================
-- MacroSight: Supabase DDL (PostgreSQL)
-- 목적: 이메일/비밀번호 인증 기반의 경량화된 사용자 관리 테이블 구성
-- 실행 위치: Supabase Dashboard > SQL Editor
-- ============================================================

-- 1. 사용자 프로필 테이블 생성
-- Supabase 기본 Auth 테이블(auth.users)과 1:1 매칭
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    last_login TIMESTAMP WITH TIME ZONE
);

-- 2. 검색 성능 향상을 위한 인덱스 생성
CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 3. RLS(Row Level Security) OFF 적용
-- 주의: 본 프로젝트는 시연 및 교육 목적이므로 빠른 테스트를 위해 보안 정책을 비활성화합니다.
-- 프로덕션 환경에서는 반드시 RLS를 활성화하고 적절한 정책을 설정하세요.
ALTER TABLE public.profiles DISABLE ROW LEVEL SECURITY;

-- 4. Supabase Auth Trigger 설정
-- 회원가입 발생 시, public.profiles 테이블에 자동으로 유저 정보를 동기화하는 트리거
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email)
  VALUES (new.id, new.email);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 기존 트리거가 있으면 삭제 후 재생성
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
