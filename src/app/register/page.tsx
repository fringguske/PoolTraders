import { AuthForm } from "@/components/auth-form";
import { SiteLogo } from "@/components/site-logo";

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-6 flex justify-center"><SiteLogo /></div>
        <AuthForm mode="register" />
      </div>
    </main>
  );
}
