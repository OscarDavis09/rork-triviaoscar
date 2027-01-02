import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/bank-review")({
  beforeLoad: () => {
    throw redirect({ to: "/" });
  },
});
