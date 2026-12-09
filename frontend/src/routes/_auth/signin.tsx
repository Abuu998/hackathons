import { AuthPage } from "@/components/auth/auth-page";
import { SignInForm } from "@/components/auth/sign-in-form";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_auth/signin")({
  component: SigninPage,
});

function SigninPage() {
  const { redirectTo } = Route.useMatch().search;
  return (
    <AuthPage
      eyebrow="Welcome back"
      title="Sign in to your account"
      description="Pick up where you left off and keep building."
      footer={
        <p className="text-center text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link
            to="/signup"
            search={{ redirectTo }}
            className="font-medium text-primary underline-offset-4 hover:underline"
          >
            Create one
          </Link>
        </p>
      }
    >
      <SignInForm />
    </AuthPage>
  );
}
