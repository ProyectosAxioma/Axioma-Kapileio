export const ICONOS_PILARES = [
	{ valor: 'leaf', etiqueta: 'Frescura / Ingredientes naturales', icono: 'tabler:leaf' },
	{ valor: 'flame', etiqueta: 'Sazón / Cocina al momento', icono: 'tabler:flame' },
	{ valor: 'tools-kitchen-2', etiqueta: 'Gastronomía / Cocina', icono: 'tabler:tools-kitchen-2' },
	{ valor: 'clock', etiqueta: 'Rapidez / Puntualidad', icono: 'tabler:clock' },
	{ valor: 'truck-delivery', etiqueta: 'Servicio a domicilio', icono: 'tabler:truck-delivery' },
	{ valor: 'award', etiqueta: 'Calidad / Distinción', icono: 'tabler:award' },
	{ valor: 'heart-handshake', etiqueta: 'Servicio cálido / Trato honesto', icono: 'tabler:heart-handshake' },
	{ valor: 'star', etiqueta: 'Excelencia', icono: 'tabler:star' },
	{ valor: 'sparkles', etiqueta: 'Higiene / Detalle', icono: 'tabler:sparkles' },
	{ valor: 'shield-check', etiqueta: 'Confianza / Garantía', icono: 'tabler:shield-check' },
	{ valor: 'thumb-up', etiqueta: 'Satisfacción', icono: 'tabler:thumb-up' },
	{ valor: 'users', etiqueta: 'Ambiente familiar / Equipo', icono: 'tabler:users' },
] as const;

export type ClaveIconoPilar = (typeof ICONOS_PILARES)[number]['valor'];

export const CLAVES_ICONOS_PILARES = ICONOS_PILARES.map((i) => i.valor) as [
	ClaveIconoPilar,
	...ClaveIconoPilar[],
];

export const OPCIONES_ICONOS_PILARES = ICONOS_PILARES.map((i) => ({
	label: i.etiqueta,
	value: i.valor,
}));

export const MAPA_ICONOS_PILARES: Record<ClaveIconoPilar, string> = Object.fromEntries(
	ICONOS_PILARES.map((i) => [i.valor, i.icono])
) as Record<ClaveIconoPilar, string>;
