import { createFileRoute } from "@tanstack/react-router";
import { QuizApp } from "@/funnel/QuizApp";
import { QUIZ_COPY } from "@/funnel/copy";

export const Route = createFileRoute("/quiz")({
  head: () => ({
    meta: [
      { title: QUIZ_COPY.pageTitle },
      { name: "description", content: QUIZ_COPY.pageDescription },
      { property: "og:title", content: QUIZ_COPY.pageTitle },
      { property: "og:description", content: QUIZ_COPY.pageDescription },
    ],
  }),
  component: QuizApp,
});
