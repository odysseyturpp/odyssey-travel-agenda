import { useEffect, useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, CalendarDays, Sun, Moon, Bus, Tickets, Users, ChartNoAxesCombined, Wallet, Clock3, Plus, UserPlus, CreditCard, TrendingUp, CircleAlert, Bell, Check, RefreshCw, X, TriangleAlert, TicketCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { dateLabel, demoToday, excursions, occupancy, upcomingEvents, type Excursion } from '@/lib/odyssey/data';
import { ExcursionCalendar } from './excursion-calendar';
import { EventDetails, StatusBadge } from './event-details';
import { useDemoAction } from './demo-actions';

export function Dashboard() {
 const action = useDemoAction();
 const [event, setEvent] = useState<Excursion | null>(null);
 const [now, setNow] = useState<Date | null>(null);
 useEffect(() => { setNow(new Date()); }, []);
 const hour = now ? Number(new Intl.DateTimeFormat('pt-BR', { timeZone: 'America/Sao_Paulo', hour: 'numeric', hourCycle: 'h23' }).format(now)) : 9;
 const greeting = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite';
 const upcoming = upcomingEvents(excursions, demoToday);
 const metrics = [
 { label: 'Próximas excursões', value: '14', icon: Bus, caption: 'Programadas neste mês', positive: false },
 { label: 'Reservas realizadas', value: '248', icon: Tickets, caption: '+18 em relação a novembro', positive: true },
 { label: 'Passageiros confirmados', value: '436', icon: Users, caption: '+12% neste mês', positive: true },
 { label: 'Ocupação total', value: '82%', icon: ChartNoAxesCombined, caption: '+6% em relação a novembro', positive: true },
 { label: 'Valores recebidos', value: 'R$ 84.650', icon: Wallet, caption: '+15,3% neste mês', positive: true },
 { label: 'Valores pendentes', value: 'R$ 18.420', icon: Clock3, caption: '8 pagamentos em aberto', positive: false },
 ];
 return <main className="page-content"><div className="welcome-row"><div><div className="eyebrow">{hour >= 18 ? <Moon size={14}/> : <Sun size={14}/>}{dateLabel(now ?? demoToday, "EEEE, dd 'de' MMMM 'de' yyyy")}</div><h1><span>{greeting},</span> Odyssey Tur<span>.</span></h1><p>Novos destinos, boas viagens. Sua operação está toda aqui.</p></div><div className="welcome-actions"><span className="demo-tag">Dados demonstrativos</span><Button variant="outline" onClick={() => action('Nova reserva')}><Plus/>Nova reserva</Button><Button onClick={() => action('Nova excursão')}><Plus/>Nova excursão</Button></div></div>
 <section className="metrics" aria-label="Indicadores demonstrativos da agência">{metrics.map(metric => <div className="metric" key={metric.label}><div className="metric-label">{metric.label}<metric.icon strokeWidth={1.7}/></div><div className={`metric-value${metric.value.startsWith('R$') ? ' money-value' : ''}`}>{metric.value}</div><div className={`metric-caption${metric.positive ? ' positive' : ''}${metric.label === 'Valores pendentes' ? ' warning-text' : ''}`}>{metric.positive && <TrendingUp/>}{metric.caption}</div></div>)}</section>
 <ExcursionCalendar/>
 <div className="lower-grid"><section className="content-band"><div className="section-heading"><div><h2><Users/>Ocupação das excursões</h2><p>Um olhar sobre as vagas dos próximos destinos</p></div><Link className="section-link" to="/excursoes">Ver todas<ArrowUpRight/></Link></div><table className="occupancy-table"><thead><tr><th>Excursão</th><th>Passageiros</th><th>Ocupação</th><th>Situação</th></tr></thead><tbody>{upcoming.slice(0,4).map(item => <tr key={item.id}><td><Button variant="ghost" className="h-auto p-0 text-[10px]" onClick={() => setEvent(item)}>{item.name}</Button><small>{dateLabel(new Date(`${item.date}T12:00:00`),'dd MMM')} · {item.destination}</small></td><td>{item.passengers} / {item.capacity}</td><td><div className="occupancy-cell"><progress className={`progress-${item.status}`} max={100} value={occupancy(item)}/><strong>{occupancy(item)}%</strong></div></td><td><StatusBadge event={item}/></td></tr>)}</tbody></table></section>
 <section className="content-band"><div className="section-heading"><div><h2><Wallet/>Resumo financeiro</h2><p>Dezembro de 2026</p></div><Link className="section-link" to="/financeiro">Detalhes<ArrowUpRight/></Link></div><div className="finance-total"><small>Total recebido no mês</small><strong>R$ 84.650<span className="text-muted-foreground text-lg">,00</span></strong><span><TrendingUp/>15,3% em relação ao mês anterior</span></div><div className="finance-breakdown"><span className="received"/><span className="pending"/><span className="expenses"/></div><div className="finance-rows"><div className="finance-row"><span><i/>Recebido</span><strong>R$ 84.650,00</strong></div><div className="finance-row pending"><span><i/>A receber</span><strong>R$ 18.420,00</strong></div><div className="finance-row expenses"><span><i/>Despesas</span><strong>R$ 32.180,00</strong></div><div className="finance-row result"><span>Resultado financeiro</span><strong>R$ 52.470,00</strong></div></div></section>
 <section className="content-band"><div className="section-heading"><h2><Clock3/>Atividades recentes</h2><span className="demo-tag">Demonstração</span></div><div className="activity-list">{[
 { icon: Tickets, title: 'Nova reserva para Campos do Jordão', detail: 'Mariana Oliveira · 2 passageiros', time: 'Há 5 min', color: '' },
 { icon: CreditCard, title: 'Pagamento registrado', detail: 'Pedro Santos · R$ 649,00 · Beto Carrero', time: 'Há 18 min', color: 'success' },
 { icon: UserPlus, title: 'Novo cliente cadastrado', detail: 'Juliana Ferreira', time: 'Há 32 min', color: '' },
 { icon: RefreshCw, title: 'Horário de embarque atualizado', detail: 'Thermas dos Laranjais · saída às 04:00', time: 'Há 1 h', color: '' },
 { icon: X, title: 'Excursão cancelada', detail: 'Hopi Hari · 22 de dezembro', time: 'Há 2 h', color: 'danger' },
 ].map(item => <div className="activity-row" key={item.title}><span className={`activity-symbol ${item.color}`}><item.icon/></span><p>{item.title}<small>{item.detail}</small></p><time>{item.time}</time></div>)}</div></section>
 <section className="content-band"><div className="section-heading"><h2><Bell/>Sua atenção faz a diferença</h2><span className="count-pill">4 alertas</span></div><div className="alert-list">{[
 { icon: Bus, title: 'Próximo embarque em 2 dias', detail: 'Campos do Jordão · confira a lista de passageiros', event: upcoming[0] },
 { icon: TriangleAlert, title: 'Beto Carrero com apenas 3 vagas', detail: 'Excursão de 06 de dezembro · 93% de ocupação', event: upcoming[1] },
 { icon: TicketCheck, title: '6 reservas aguardando confirmação', detail: 'Acompanhe as reservas da sua agência', path: '/reservas' as const },
 { icon: Clock3, title: '8 pagamentos pendentes', detail: 'Total de R$ 18.420,00 a receber', path: '/financeiro' as const },
 ].map(item => <div className="alert-row" key={item.title}><item.icon/><p>{item.title}<small>{item.detail}</small></p>{item.path ? <Button variant="ghost" size="icon" asChild><Link to={item.path} aria-label={item.title}><ChevronArrow/></Link></Button> : <Button variant="ghost" size="icon" aria-label={item.title} onClick={() => { if(item.event) setEvent(item.event); }}><ChevronArrow/></Button>}</div>)}</div></section></div>
 <section className="quick-actions" aria-label="Ações rápidas"><span>Ações rápidas</span><Button variant="outline" onClick={() => action('Nova excursão')}><Bus/>Nova excursão</Button><Button variant="outline" onClick={() => action('Nova reserva')}><Tickets/>Nova reserva</Button><Button variant="outline" onClick={() => action('Novo cliente')}><UserPlus/>Novo cliente</Button><Button variant="outline" onClick={() => action('Registrar pagamento')}><CreditCard/>Registrar pagamento</Button></section><footer className="page-footer"><span>© 2026 Odyssey Tur · Gestão que leva você mais longe.</span><span>Ambiente de demonstração · Nenhum dado real</span></footer><EventDetails event={event} onClose={() => setEvent(null)}/></main>;
}
function ChevronArrow() { return <ArrowRight size={13}/>; }
