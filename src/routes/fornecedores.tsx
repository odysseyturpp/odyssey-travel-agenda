import { createFileRoute } from '@tanstack/react-router';
import { SectionPreview } from '@/components/odyssey/section-preview';
import { pageHead } from '@/lib/odyssey/data';
export const Route = createFileRoute('/fornecedores')({ head: () => pageHead('Fornecedores', 'Área de fornecedores da Odyssey Tur: prévia demonstrativa para a gestão da agência de viagens.'), component: SectionPage });
function SectionPage() { return <SectionPreview path="/fornecedores"/>; }
