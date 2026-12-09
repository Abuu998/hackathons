import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Textarea } from "@/components/ui/textarea";
import {
  createHackathonSchema as createHackathonSchemaImport,
  type CreateHackathon as CreateHackathonInput,
} from "@server/validations";
import { useForm } from "@tanstack/react-form";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { format, formatISO, type DateArg, parseISO } from "date-fns";
import { ArrowLeft, ArrowRight, CalendarDays, LoaderCircle } from "lucide-react";
import { useCreateHackathon } from "@/queries";

export const Route = createFileRoute("/hackathons/_authenticated/create")({
  component: CreateHackathon,
});

const createHackathonSchema = createHackathonSchemaImport.omit({
  ownerId: true,
});

type DatePickerFieldProps = {
  id: string;
  label: string;
  value?: DateArg<Date> | undefined;
  onChange: (value: DateArg<Date> | undefined) => void;
  onBlur: () => void;
  isInvalid: boolean;
  errors: Array<{ message?: string } | undefined>;
};

function DatePickerField({
  id,
  label,
  value,
  onChange,
  onBlur,
  isInvalid,
  errors,
}: DatePickerFieldProps) {
  const errorId = `${id}-error`;

  return (
    <Field data-invalid={isInvalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Popover>
        <PopoverTrigger
          render={
            <Button
              id={id}
              type="button"
              variant="outline"
              data-empty={!value}
              aria-invalid={isInvalid}
              aria-describedby={errorId}
              className="h-11 w-full justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
            />
          }
        >
          <CalendarDays />
          {value ? format(value, "EEEE, dd MMM yyyy") : <span>Pick a date</span>}
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar
            mode="single"
            selected={value as Date}
            onSelect={(date) => {
              onChange(date);
              onBlur();
            }}
          />
        </PopoverContent>
      </Popover>
      {isInvalid && <FieldError id={errorId} errors={errors} />}
    </Field>
  );
}

function CreateHackathon() {
  const { user } = Route.useRouteContext();
  const navigate = useNavigate();
  const createHackathonMutation = useCreateHackathon(user.id);
  const defaultValues: Omit<CreateHackathonInput, "ownerId"> = {
    name: "",
    slug: "",
    description: "",
    location: "",
    isOnline: false,
    startDate: "",
    endDate: "",
    registrationStartDate: undefined,
    registrationEndDate: undefined,
  };
  const form = useForm({
    defaultValues,
    validators: {
      onChange: createHackathonSchema,
      onSubmit: createHackathonSchema,
    },
    onSubmit: async ({ value }) => {
      const newHackathon = {
        ...value,
        ownerId: user.id,
        startDate: formatISO(value.startDate, {
          representation: "date",
        }),
        endDate: formatISO(value.endDate, { representation: "date" }),
        registrationStartDate: value.registrationStartDate
          ? formatISO(value.registrationStartDate, {
              representation: "date",
            })
          : undefined,
        registrationEndDate: value.registrationEndDate
          ? formatISO(value.registrationEndDate, {
              representation: "date",
            })
          : undefined,
      };

      createHackathonMutation.mutate(newHackathon);
      void navigate({ to: "/hackathons" });
    },
  });

  return (
    <main className="py-2">
      <div className="wrapper max-w-3xl space-y-6 py-6 md:py-10">
        <Link
          to="/hackathons"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Back to hackathons
        </Link>

        <header className="space-y-2">
          <p className="text-sm font-medium text-primary">Host an event</p>
          <h1 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">
            Create a hackathon
          </h1>
          <p className="text-muted-foreground">
            Add the details so participants know what to expect.
          </p>
        </header>

        <section className="rounded-xl border bg-card p-5 shadow-sm md:p-8">
          <form
            noValidate
            className="space-y-8"
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              void form.handleSubmit();
            }}
          >
            <FieldGroup>
              <div className="space-y-1">
                <h2 className="font-heading text-lg font-semibold">Event details</h2>
                <p className="text-sm text-muted-foreground">Share the basics about your event.</p>
              </div>

              <form.Field name="name">
                {(field) => {
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>Hackathon name</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) => field.handleChange(event.target.value)}
                        placeholder="e.g. Build for Tomorrow"
                        className="h-11"
                        aria-invalid={isInvalid}
                        aria-describedby="create-name-error"
                      />
                      {isInvalid && (
                        <FieldError id="create-name-error" errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>

              <form.Field name="slug">
                {(field) => {
                  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>URL slug</FieldLabel>
                      <Input
                        id={field.name}
                        name={field.name}
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(event) => field.handleChange(event.target.value)}
                        placeholder="build-for-tomorrow"
                        className="h-11"
                        aria-invalid={isInvalid}
                        aria-describedby="create-slug-description create-slug-error"
                      />
                      <FieldDescription id="create-slug-description">
                        This will be used in the hackathon URL.
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError id="create-slug-error" errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              </form.Field>

              <form.Field name="description">
                {(field) => (
                  <Field>
                    <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(event) => field.handleChange(event.target.value)}
                      placeholder="What will participants build, learn, or experience?"
                      className="min-h-28"
                    />
                  </Field>
                )}
              </form.Field>

              <form.Field name="isOnline">
                {(field) => (
                  <Field orientation="horizontal">
                    <Checkbox
                      id={field.name}
                      name={field.name}
                      checked={field.state.value}
                      onCheckedChange={(checked) => field.handleChange(checked === true)}
                    />
                    <div className="space-y-1">
                      <FieldLabel htmlFor={field.name} className="font-medium">
                        This is an online event
                      </FieldLabel>
                      <FieldDescription>Uncheck this for an in-person hackathon.</FieldDescription>
                    </div>
                  </Field>
                )}
              </form.Field>

              <form.Subscribe selector={(state) => state.values.isOnline}>
                {(isOnline) =>
                  !isOnline && (
                    <form.Field name="location">
                      {(field) => (
                        <Field>
                          <FieldLabel htmlFor={field.name}>Location</FieldLabel>
                          <Input
                            id={field.name}
                            name={field.name}
                            value={field.state.value}
                            onBlur={field.handleBlur}
                            onChange={(event) => field.handleChange(event.target.value)}
                            placeholder="City, venue, or address"
                            className="h-11"
                          />
                        </Field>
                      )}
                    </form.Field>
                  )
                }
              </form.Subscribe>
            </FieldGroup>

            <FieldGroup>
              <div className="space-y-1 border-t pt-6">
                <h2 className="font-heading text-lg font-semibold">Schedule</h2>
                <p className="text-sm text-muted-foreground">
                  Set the event and registration dates.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <form.Field name="startDate">
                  {(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    const value = field.state.value ? parseISO(field.state.value) : undefined;

                    return (
                      <DatePickerField
                        id={field.name}
                        label="Event starts"
                        value={value}
                        onChange={(date) =>
                          field.handleChange(date ? format(date, "yyyy-MM-dd") : "")
                        }
                        onBlur={field.handleBlur}
                        isInvalid={isInvalid}
                        errors={field.state.meta.errors}
                      />
                    );
                  }}
                </form.Field>

                <form.Field name="endDate">
                  {(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
                    const value = field.state.value ? parseISO(field.state.value) : undefined;

                    return (
                      <DatePickerField
                        id={field.name}
                        label="Event ends"
                        value={value}
                        onChange={(date) =>
                          field.handleChange(
                            date
                              ? formatISO(date, {
                                  representation: "date",
                                })
                              : "",
                          )
                        }
                        onBlur={field.handleBlur}
                        isInvalid={isInvalid}
                        errors={field.state.meta.errors}
                      />
                    );
                  }}
                </form.Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <form.Field name="registrationStartDate">
                  {(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                    return (
                      <DatePickerField
                        id={field.name}
                        label="Registration opens"
                        value={field.state.value}
                        onChange={(date) =>
                          field.handleChange(
                            date
                              ? formatISO(date, {
                                  representation: "date",
                                })
                              : "",
                          )
                        }
                        onBlur={field.handleBlur}
                        isInvalid={isInvalid}
                        errors={field.state.meta.errors}
                      />
                    );
                  }}
                </form.Field>

                <form.Field name="registrationEndDate">
                  {(field) => {
                    const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

                    return (
                      <DatePickerField
                        id={field.name}
                        label="Registration closes"
                        value={field.state.value}
                        onChange={(date) =>
                          field.handleChange(
                            date
                              ? formatISO(date, {
                                  representation: "date",
                                })
                              : "",
                          )
                        }
                        onBlur={field.handleBlur}
                        isInvalid={isInvalid}
                        errors={field.state.meta.errors}
                      />
                    );
                  }}
                </form.Field>
              </div>
            </FieldGroup>

            <div className="flex flex-col-reverse gap-3 border-t pt-6 sm:flex-row sm:justify-end">
              <Button
                type="button"
                variant="outline"
                nativeButton={false}
                render={<Link to="/hackathons" />}
              >
                Cancel
              </Button>
              <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting]}>
                {([canSubmit, isSubmitting]) => (
                  <Button
                    type="submit"
                    className="gap-2"
                    disabled={isSubmitting || createHackathonMutation.isPending || !canSubmit}
                  >
                    {isSubmitting || createHackathonMutation.isPending ? (
                      <>
                        <LoaderCircle className="animate-spin" />
                        Creating hackathon...
                      </>
                    ) : (
                      <>
                        Review hackathon
                        <ArrowRight />
                      </>
                    )}
                  </Button>
                )}
              </form.Subscribe>
            </div>
          </form>
        </section>
      </div>
    </main>
  );
}
