import { createFileRoute } from '@tanstack/react-router';
import { ExcursionCalendar } from '@/components/odyssey/excursion-calendar';
import { pageHead } from '@/lib/odyssey/data';
export const Route = createFileRoute('/calendario')({ head: () => pageHead('Calendário', 'Calendário mensal de excursões da Odyssey Tur, com agenda, situações e próximos embarques.'), component: CalendarPage });
function CalendarPage() { return <main className="page-content"><div className="welcome-row"><div><div className="eyebrow">AGENDA DA AGÊNCIA</div><h1>Calendário</h1><p>Os próximos destinos da Odyssey Tur, sempre à vista.</p></div><span className="demo-tag">Dados demonstrativos</span></div><ExcursionCalendar standalone/></main>; }
