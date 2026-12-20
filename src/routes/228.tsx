import { createFileRoute } from "@tanstack/react-router";
import { QuizApp } from "@/funnel/QuizApp";
import { QUIZ_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/228")({
  head: () => ({
    meta: [
      { title: QUIZ_COPY.pageTitle },
      { name: "description", content: QUIZ_COPY.pageDescription },
    ],
  }),
  component: QuizApp,
});
