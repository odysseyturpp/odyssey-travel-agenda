import { describe, expect, it } from 'vitest';
import { excursions, eventsOnDay, filterEvents, monthDays, occupancy, upcomingEvents, statusLabels, demoToday } from './data';

describe('Excursion calendar rules', () => {
 it('includes complete weeks and adjacent month dates in December', () => {
  const days = monthDays(new Date(2026, 11, 3));
  expect(days).toHaveLength(35);
  expect(days[0]?.getDate()).toBe(29);
  expect(days[0]?.getMonth()).toBe(10);
  expect(days.at(-1)?.getDate()).toBe(2);
  expect(days.at(-1)?.getMonth()).toBe(0);
 });
 it('shows all excursions on the same day', () => {
  expect(eventsOnDay(excursions, new Date(2026, 11, 12)).map(event => event.name)).toEqual(['Hopi Hari', 'Paraty & Trindade']);
 });
 it('filters cancelled excursions independently from other statuses', () => {
  expect(filterEvents(excursions, 'cancelled', 'all').map(event => event.id)).toEqual([10]);
 });
 it('combines status and event type filters', () => {
  expect(filterEvents(excursions, 'confirmed', 'Feriado').map(event => event.name)).toEqual(['Natal em Gramado']);
 });
 it('keeps cancelled trips out of upcoming commitments', () => {
  const events = upcomingEvents(excursions, demoToday);
  expect(events[0]?.name).toBe('Campos do Jordão');
  expect(events.some(event => event.id === 10)).toBe(false);
  expect(events.some(event => event.id === 17 || event.id === 18)).toBe(false);
 });
 it('calculates occupancy from confirmed passengers and capacity', () => {
  const event = excursions.find(item => item.id === 2);
  if (!event) throw new Error('Missing demo excursion');
  expect(occupancy(event)).toBe(93);
 });
 it('preserves the requested meanings of event statuses', () => {
  expect(statusLabels.scheduled).toBe('Programada');
  expect(statusLabels.confirmed).toBe('Confirmada');
  expect(statusLabels.attention).toBe('Poucas vagas');
  expect(statusLabels.cancelled).toBe('Cancelada');
 });
});