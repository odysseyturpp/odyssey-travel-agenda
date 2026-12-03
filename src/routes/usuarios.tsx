import { createFileRoute } from '@tanstack/react-router';
import { SectionPreview } from '@/components/odyssey/section-preview';
import { pageHead } from '@/lib/odyssey/data';
export const Route = createFileRoute('/usuarios')({ head: () => pageHead('Usuários e permissões', 'Área de usuários e permissões da Odyssey Tur: prévia demonstrativa para a gestão da agência de viagens.'), component: SectionPage });
function SectionPage() { return <SectionPreview path="/usuarios"/>; }
