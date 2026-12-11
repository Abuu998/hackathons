import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { signUpSchema } from "@/schemas/auth";
import { useForm } from "@tanstack/react-form";
import { useNavigate, useSearch } from "@tanstack/react-router";
import { ArrowRight, Eye, EyeOff, LoaderCircle, LockKeyhole, Mail, UserRound } from "lucide-react";
import { useState } from "react";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../ui/input-group";

export function SignUpForm() {
  const { redirectTo } = useSearch({ from: "/_auth" });
  const navigate = useNavigate();
  const [show, setShow] = useState({
    password: false,
    confirmPassword: false,
  });
  const [authError, setAuthError] = useState<string | null>(null);
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onChange: signUpSchema,
      onSubmit: signUpSchema,
    },
    onSubmit: async ({ value }) => {
      setAuthError(null);

      try {
        const result = await authClient.signUp.email({
          name: value.name.trim(),
          email: value.email.trim(),
          password: value.password,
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

  const showToggle = (field: "password" | "confirmPassword") => {
    setShow((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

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
        <form.Field name="name">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Full name</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    autoComplete="name"
                    placeholder="Your name"
                    className="h-11 pl-10"
                    aria-invalid={isInvalid}
                    aria-describedby="signup-name-error"
                  />
                  <InputGroupAddon>
                    <UserRound />
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && (
                  <FieldError id="signup-name-error" errors={field.state.meta.errors} />
                )}
              </Field>
            );
          }}
        </form.Field>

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
                    aria-describedby="signup-email-error"
                  />
                  <InputGroupAddon>
                    <Mail />
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && (
                  <FieldError id="signup-email-error" errors={field.state.meta.errors} />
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
                    type={show.password ? "text" : "password"}
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="h-11 pl-10"
                    aria-describedby="signup-password-description signup-password-error"
                  />
                  <InputGroupAddon>
                    <LockKeyhole />
                  </InputGroupAddon>
                  <InputGroupAddon
                    align="inline-end"
                    className="cursor-pointer"
                    onClick={() => showToggle("password")}
                  >
                    {!show.password ? <Eye /> : <EyeOff />}
                  </InputGroupAddon>
                </InputGroup>
                {isInvalid && (
                  <FieldError id="signup-password-error" errors={field.state.meta.errors} />
                )}
              </Field>
            );
          }}
        </form.Field>

        <form.Field name="confirmPassword">
          {(field) => {
            const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

            return (
              <Field data-invalid={isInvalid}>
                <FieldLabel htmlFor={field.name}>Confirm Password</FieldLabel>
                <InputGroup>
                  <InputGroupInput
                    type={show.confirmPassword ? "text" : "password"}
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    aria-invalid={isInvalid}
                    autoComplete="current-password"
                    placeholder="••••••••"
                    className="h-11 pl-10"
                    aria-describedby="signup-confirm-password-description signup-confirm-password-error"
                  />
                  <InputGroupAddon>
                    <LockKeyhole />
                  </InputGroupAddon>
                  <InputGroupAddon
                    align="inline-end"
                    className="cursor-pointer"
                    onClick={() => showToggle("confirmPassword")}
                  >
                    {!show.confirmPassword ? <Eye /> : <EyeOff />}
                  </InputGroupAddon>
                </InputGroup>
                <FieldDescription id="signup-confirm-password-description">
                  Password must be at least 8 characters.
                </FieldDescription>
                {isInvalid && (
                  <FieldError id="signup-confirm-password-error" errors={field.state.meta.errors} />
                )}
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
                Creating account...
              </>
            ) : (
              <>
                Create account
                <ArrowRight />
              </>
            )}
          </Button>
        )}
      </form.Subscribe>
    </form>
  );
}
