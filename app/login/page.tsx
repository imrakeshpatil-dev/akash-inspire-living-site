import { Suspense } from "react";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Login"
};

export default function LoginPage() {
  return (
    <section className="section">
      <div className="container narrow">
        <Suspense fallback={<p>Loading login form...</p>}>
          <LoginForm />
        </Suspense>
      </div>
    </section>
  );
}
