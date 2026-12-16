import { AuthForm } from "@/components/AuthForm";
export default function Login({ searchParams }: { searchParams: { error?: string; info?: string } }) {
  return <AuthForm mode="login" error={searchParams.error} info={searchParams.info} />;
}
