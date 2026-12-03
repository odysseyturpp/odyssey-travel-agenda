import { addDays, endOfMonth, endOfWeek, format, isSameDay, startOfMonth, startOfWeek } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export type Status = 'scheduled' | 'confirmed' | 'attention' | 'cancelled';
export type EventType = 'Excursão' | 'Fim de semana' | 'Feriado';
export interface Excursion { id: number; name: string; destination: string; date: string; time: string; status: Status; type: EventType; passengers: number; capacity: number; price: number; boarding: string; }
export const statusLabels: Record<Status, string> = { scheduled: 'Programada', confirmed: 'Confirmada', attention: 'Poucas vagas', cancelled: 'Cancelada' };
export const demoToday = new Date(2026, 11, 3);
const rows: Array<[number, string, string, string, string, Status, EventType, number, number, number]> = [
 [1, 'Campos do Jordão', 'Campos do Jordão · SP', '2026-12-05', '05:30', 'confirmed', 'Fim de semana', 38, 46, 389],
 [2, 'Beto Carrero World', 'Penha · SC', '2026-12-06', '22:00', 'attention', 'Excursão', 43, 46, 649],
 [3, 'Thermas dos Laranjais', 'Olímpia · SP', '2026-12-08', '04:00', 'confirmed', 'Excursão', 36, 46, 329],
 [4, 'Hopi Hari', 'Vinhedo · SP', '2026-12-12', '06:00', 'scheduled', 'Excursão', 28, 46, 259],
 [5, 'Paraty & Trindade', 'Paraty · RJ', '2026-12-12', '23:30', 'confirmed', 'Fim de semana', 32, 40, 599],
 [6, 'Aparecida', 'Aparecida · SP', '2026-12-13', '05:00', 'confirmed', 'Excursão', 40, 46, 189],
 [7, 'Beto Carrero World', 'Penha · SC', '2026-12-16', '22:00', 'scheduled', 'Excursão', 24, 46, 649],
 [8, 'Thermas dos Laranjais', 'Olímpia · SP', '2026-12-19', '04:00', 'attention', 'Excursão', 44, 46, 329],
 [9, 'Natal em Gramado', 'Gramado · RS', '2026-12-20', '19:00', 'confirmed', 'Feriado', 38, 40, 1890],
 [10, 'Hopi Hari', 'Vinhedo · SP', '2026-12-22', '06:00', 'cancelled', 'Excursão', 0, 46, 259],
 [11, 'Natal em família', 'Águas de Lindóia · SP', '2026-12-24', '07:00', 'scheduled', 'Feriado', 26, 40, 890],
 [12, 'Praias de Ubatuba', 'Ubatuba · SP', '2026-12-26', '23:00', 'confirmed', 'Fim de semana', 39, 46, 449],
 [13, 'Réveillon em Copacabana', 'Rio de Janeiro · RJ', '2026-12-30', '21:00', 'attention', 'Feriado', 44, 46, 1290],
 [14, 'Virada em Florianópolis', 'Florianópolis · SC', '2026-12-31', '18:00', 'scheduled', 'Feriado', 30, 46, 1490],
 [15, 'Beto Carrero World', 'Penha · SC', '2027-01-03', '22:00', 'scheduled', 'Excursão', 21, 46, 649],
 [16, 'Thermas dos Laranjais', 'Olímpia · SP', '2027-01-09', '04:00', 'confirmed', 'Excursão', 35, 46, 329],
 [17, 'Campos do Jordão', 'Campos do Jordão · SP', '2026-11-28', '05:30', 'confirmed', 'Fim de semana', 41, 46, 389],
 [18, 'Hopi Hari', 'Vinhedo · SP', '2026-12-02', '06:00', 'confirmed', 'Excursão', 42, 46, 259],
];
export const excursions: Excursion[] = rows.map(([id, name, destination, date, time, status, type, passengers, capacity, price]) => ({ id, name, destination, date, time, status, type, passengers, capacity, price, boarding: 'Terminal Rodoviário Tietê · São Paulo' }));
export function eventDate(event: Excursion) { return new Date(`${event.date}T${event.time}:00`); }
export function monthDays(date: Date) { const start = startOfWeek(startOfMonth(date), { weekStartsOn: 0 }); const end = endOfWeek(endOfMonth(date), { weekStartsOn: 0 }); const result: Date[] = []; for (let day = start; day <= end; day = addDays(day, 1)) result.push(day); return result; }
export function eventsOnDay(events: Excursion[], day: Date) { return events.filter(event => isSameDay(eventDate(event), day)); }
export function filterEvents(events: Excursion[], status: string, type: string, query = '') { return events.filter(event => (status === 'all' || event.status === status) && (type === 'all' || event.type === type) && `${event.name} ${event.destination}`.toLocaleLowerCase('pt-BR').includes(query.toLocaleLowerCase('pt-BR'))); }
export function upcomingEvents(events: Excursion[], today: Date) { return events.filter(event => eventDate(event) >= today && event.status !== 'cancelled').sort((a,b) => eventDate(a).getTime() - eventDate(b).getTime()); }
export function occupancy(event: Excursion) { return event.capacity > 0 ? Math.round(event.passengers / event.capacity * 100) : 0; }
export const money = (value: number) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value);
export const dateLabel = (date: Date, pattern = "d 'de' MMMM 'de' yyyy") => format(date, pattern, { locale: ptBR });
export const sectionNames = { '/': 'Visão geral', '/calendario': 'Calendário', '/excursoes': 'Excursões', '/reservas': 'Reservas', '/passageiros': 'Passageiros', '/clientes': 'Clientes', '/financeiro': 'Financeiro', '/fornecedores': 'Fornecedores', '/veiculos': 'Veículos', '/embarques': 'Pontos de embarque', '/relatorios': 'Relatórios', '/usuarios': 'Usuários e permissões', '/configuracoes': 'Configurações' } as const;
export type SectionPath = keyof typeof sectionNames;
export function pageHead(title: string, description: string) { return { meta: [{ title: `${title} | Odyssey Tur` }, { name: 'description', content: description }, { property: 'og:title', content: `${title} | Odyssey Tur` }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] }; }
