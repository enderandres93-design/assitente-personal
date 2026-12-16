import { AuthForm } from "@/components/AuthForm";
export default function Register({ searchParams }: { searchParams: { error?: string } }) {
  return <AuthForm mode="register" error={searchParams.error} />;
}
