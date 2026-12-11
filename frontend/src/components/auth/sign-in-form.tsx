import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { signInSchema } from "@/schemas/auth";
import { useForm } from "@tanstack/react-form";
import { useNavigate } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail } from "lucide-react";
import { useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";
import { Checkbox } from "../ui/checkbox";
import { useSearch } from "@tanstack/react-router";

export function SignInForm() {
  const { redirectTo } = useSearch({ from: "/_auth" });
  const navigate = useNavigate();
  const [show, setShow] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      rememberMe: true,
    },
    validators: {
      onChange: signInSchema,
      onSubmit: signInSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      try {
        const result = await authClient.signIn.email({
          email: value.email.trim(),
          password: value.password,
          rememberMe: value.rememberMe,
        });

        if (result.error) {
          setAuthError(result.error.message ?? "Authentication failed. Please try again.");
          return;
        }

        await navigate({
          to: redirectTo || "/hackathons",
          replace: true,
        });
      } catch (error) {
        setAuthError(
          error instanceof Error ? error.message : "Unable to connect. Please try again.",
        );
      }
    },
  });

  return (
    <form
      noValidate
      className="space-y-5"
      onSubmit={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void form.handleSubmit();
      }}
    >
      <FieldGroup>
        <form.Field name="email">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Email address</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    type="email"
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="h-11 pl-10"
                    aria-invalid={isInvalid}
                    aria-describedby="signin-email-error"
                  />
                  <InputGroupAddon>
                    <Mail />
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && (
                  <FieldError id="signin-email-error" errors={field.state.meta.errors} />
                )}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="password">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    type={show ? "text" : "password"}
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="h-11 pl-10"
                    aria-describedby="signin-password-error"
                  />
                  <InputGroupAddon>
                    <LockKeyhole />
                  </InputGroupAddon>
                  <InputGroupAddon
                    align="inline-end"
                    className="cursor-pointer"
                    onClick={() => setShow(!show)}
                  >
                    {!show ? <Eye /> : <EyeOff />}
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && (
                  <FieldError id="signin-password-error" errors={field.state.meta.errors} />
                )}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="rememberMe">
          {(field) => {
            return (
              <Field orientation="horizontal">
                <Checkbox
                  id={field.name}
                  name={field.name}
                  checked={field.state.value}
                  onCheckedChange={(checked) => field.handleChange(checked === true)}
                />
                <FieldLabel htmlFor={field.name} className="font-normal">
                  Remember me
                </FieldLabel>
              </Field>
            );
          }}
        </form.Field>
      </FieldGroup>

      {authError && (
        <p
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2.5 text-sm text-destructive"
        >
          {authError}
        </p>
      )}

      <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
        {([canSubmit, isSubmitting]) => (
          <Button type="submit" className="h-11 w-full gap-2" disabled={isSubmitting || !canSubmit}>
            {isSubmitting ? (
              <>
                <LoaderCircle className="animate-spin" />
                Signing in...
              </>
            ) : (
              <>
                Sign in
                <ArrowRight />
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
