import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/odyssey/dashboard";
import { pageHead } from "@/lib/odyssey/data";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => pageHead("Visão geral", "Painel administrativo da Odyssey Tur com calendário de excursões, próximos embarques, ocupação e resumo financeiro."),
  component: Dashboard,
});
