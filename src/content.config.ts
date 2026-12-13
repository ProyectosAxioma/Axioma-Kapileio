import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE_PROPIETARIO } from './consts';
import { CLAVES_ICONOS_PILARES } from './data/sobreNosotros';

// Helpers a prueba de fallos cuando Keystatic guarda null, strings vacíos o entradas vacías
const textoSeguro = (porDefecto = '') =>
	z.preprocess((val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : porDefecto), z.string());

const textoOpcional = z.preprocess(
	(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
	z.string().optional()
);

const textoOpcionalLimpio = z.preprocess(
	(val) => (typeof val === 'string' ? val.trim() : ''),
	z.string().default('')
);

const listaTextosLimpia = z.preprocess(
	(val) =>
		Array.isArray(val)
			? Array.from(
					new Set(
						val
							.filter((item): item is string => typeof item === 'string')
							.map((item) => item.trim())
							.filter((item) => item.length > 0)
					)
				)
			: [],
	z.array(z.string()).default([])
);

const numeroSeguro = (porDefecto = 0) =>
	z.preprocess(
		(val) => (typeof val === 'number' && !Number.isNaN(val) && val >= 0 ? val : porDefecto),
		z.number().min(0)
	);

const numeroPositivoOpcional = z.preprocess(
	(val) => (typeof val === 'number' && !Number.isNaN(val) && val > 0 ? val : undefined),
	z.number().positive().optional()
);

const booleanoSeguro = (porDefecto = false) =>
	z.preprocess((val) => (val === null || val === undefined ? porDefecto : Boolean(val)), z.boolean());

const fechaSegura = z.preprocess((val) => {
	if (!val) return new Date();
	const d = val instanceof Date ? val : new Date(val as string | number);
	return Number.isNaN(d.getTime()) ? new Date() : d;
}, z.date());

const fechaOpcional = z.preprocess((val) => {
	if (!val) return undefined;
	const d = val instanceof Date ? val : new Date(val as string | number);
	return Number.isNaN(d.getTime()) ? undefined : d;
}, z.date().optional());

const blog = defineCollection({
	loader: glob({ base: './src/content/avisos', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
// LO OBLIGATORIO (Con respaldo automático para que nunca explote aunque lo dejen vacío)
			title: textoSeguro('Aviso sin título'),
			description: textoOpcionalLimpio,
			pubDate: fechaSegura,
// LO OPCIONAL
			updatedDate: fechaOpcional,
			draft: booleanoSeguro(false), // Ocultar borradores al público
			destacado: booleanoSeguro(false), // Fijar en portada del blog
			tiempoLectura: numeroPositivoOpcional, // Tiempo estimado de lectura (minutos)

// Multimedia
			heroImage: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
				image().optional()
			),

// Taxonomía (Filtros)
			categoria: textoOpcional,
			tags: listaTextosLimpia,

// Autoría
			author: textoSeguro(SITE_PROPIETARIO),

// SEO
			seoTitle: textoOpcional,
			metaTitle: textoOpcional,
			metaDescription: textoOpcional,
			canonicalURL: textoOpcional,
		}),
});

// Valores para los productos del catálogo / menú
const productos = defineCollection({
	loader: glob({ base: './src/content/productos', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			nombre: textoSeguro('Producto sin nombre'),
			descripcion: textoOpcionalLimpio,
			precio: numeroSeguro(0),
			precioDescuento: numeroPositivoOpcional,
			promocion: z.preprocess(
				(val) => (val === '2x1' || val === '3x2' ? val : 'ninguna'),
				z.enum(['ninguna', '2x1', '3x2'])
			),
			categorias: z.preprocess(
				(val) => {
					const limpias = Array.isArray(val)
						? Array.from(
								new Set(
									val
										.filter((item): item is string => typeof item === 'string')
										.map((item) => item.trim())
										.filter((item) => item.length > 0)
								)
							)
						: [];
					return limpias.length > 0 ? limpias : ['General'];
				},
				z.array(z.string()).default(['General'])
			),
			subcategorias: listaTextosLimpia,
			imagenPrincipal: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : '../../assets/productos/Placeholder.svg'),
				image()
			),
// Filtramos nulos/vacíos y recortamos a máximo 5 para que nunca falle la compilación
			imagenesSecundarias: z.preprocess(
				(val) =>
					Array.isArray(val)
						? val.filter((img): img is string => typeof img === 'string' && img.trim().length > 0).slice(0, 5)
						: [],
				z.array(image()).max(5).default([])
			),
			disponibilidad: booleanoSeguro(true),
			destacado: booleanoSeguro(false),
		}),
});

// Configuración editable desde Keystatic (contacto y redes sociales)
const configuracion = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'contacto.{md,mdx}' }),
	schema: z.object({
		direccion: textoOpcionalLimpio,
		telefonos: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						etiqueta: textoOpcionalLimpio,
						numero: z.preprocess(
							(v) =>
								typeof v === 'string'
									? v.trim()
									: typeof v === 'number' && Number.isFinite(v)
										? String(v)
										: '',
							z.string().default('')
						),
						whatsapp: booleanoSeguro(true),
						principal: booleanoSeguro(false),
					})
				)
				.default([])
		),
		correo: textoOpcionalLimpio,
		redes: z.preprocess(
			(val) => (val && typeof val === 'object' ? val : {}),
			z
				.object({
					facebook: textoOpcionalLimpio,
					instagram: textoOpcionalLimpio,
					tiktok: textoOpcionalLimpio,
					x: textoOpcionalLimpio,
					youtube: textoOpcionalLimpio,
					threads: textoOpcionalLimpio,
					linkedin: textoOpcionalLimpio,
					telegram: textoOpcionalLimpio,
					googleMaps: textoOpcionalLimpio,
				})
				.default({
					facebook: '',
					instagram: '',
					tiktok: '',
					x: '',
					youtube: '',
					threads: '',
					linkedin: '',
					telegram: '',
					googleMaps: '',
				})
		),
		otrasRedes: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						nombre: textoOpcionalLimpio,
						url: textoOpcionalLimpio,
					})
				)
				.default([])
		),
	}),
});

// Página Sobre Nosotros editable desde Keystatic
const sobreNosotros = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'sobre-nosotros.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			titulo: textoSeguro('Sobre Nosotros'),
			subtitulo: textoOpcionalLimpio,
			imagen: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
				image().optional()
			),
			textoAlternativoImagen: textoOpcionalLimpio,
			pilares: z.preprocess(
				(val) => (Array.isArray(val) ? val : []),
				z
					.array(
						z.object({
							icono: z.preprocess(
								(v) =>
									typeof v === 'string' && (CLAVES_ICONOS_PILARES as readonly string[]).includes(v)
										? v
										: 'leaf',
								z.enum(CLAVES_ICONOS_PILARES).default('leaf')
							),
							titulo: textoOpcionalLimpio,
							descripcion: textoOpcionalLimpio,
						})
					)
					.default([])
			),
		}),
});

// Página Términos y Condiciones editable desde Keystatic
const terminos = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'terminos.{md,mdx}' }),
	schema: z.object({
		titulo: textoSeguro('Términos y Condiciones'),
		descripcionSeo: textoOpcionalLimpio,
		ultimaActualizacion: textoOpcionalLimpio,
	}),
});

export const collections = {
	blog,
	productos,
	configuracion,
	sobreNosotros,
	terminos,
};
