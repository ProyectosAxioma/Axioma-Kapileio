import { config, fields, collection, singleton } from '@keystatic/core';
import { GITHUB_REPO, SITE_PROPIETARIO } from './src/consts';
import { OPCIONES_ICONOS_PILARES } from './src/data/sobreNosotros';

const isProd = import.meta.env.PROD;

export default config({
// Aqui cambiale dependiendo de tu usuario y la repo, si no, no te deja accerder, revisa consts.ts
    storage: isProd
    ? {
        kind: 'github',
        repo: GITHUB_REPO,
      }
    : {
        kind: 'local',
      },
    singletons: {
// --- CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES ---
        contacto: singleton({
            label: 'Contacto y Redes Sociales',
            path: 'src/content/configuracion/contacto',
            format: { contentField: 'content' },
            schema: {
                direccion: fields.text({
                    label: 'Dirección / Horarios (Opcional)',
                    description: 'Dirección del local, zona de reparto u horarios de atención. Si lo dejas vacío, no se mostrará.',
                    multiline: true,
                }),
                telefonos: fields.array(
                    fields.object({
                        etiqueta: fields.text({
                            label: 'Etiqueta (Opcional)',
                            description: 'Ej. Principal, Pedidos WhatsApp, Sucursal Centro',
                        }),
                        numero: fields.text({
                            label: 'Número de teléfono / WhatsApp (Obligatorio)',
                            description: 'Escribe los 10 dígitos (ej. 5512345678). El código de México (+52) se agrega automáticamente; si es de otro país, inclúyelo.',
                            validation: { isRequired: true, length: { min: 10 } },
                        }),
                        whatsapp: fields.checkbox({
                            label: '¿Este número tiene WhatsApp?',
                            defaultValue: true,
                        }),
                        principal: fields.checkbox({
                            label: '¿Usar como WhatsApp principal (carrito, pedidos directos y formulario)?',
                            defaultValue: false,
                        }),
                    }),
                    {
                        label: 'Teléfonos / WhatsApp',
                        description: 'Agrega uno o varios números. Marca uno como principal para recibir los pedidos de WhatsApp.',
                        itemLabel: (props) => {
                            const etiqueta = props.fields.etiqueta.value;
                            const numero = props.fields.numero.value || 'Sin número';
                            const principal = props.fields.principal.value ? ' (Principal)' : '';
                            return `${etiqueta ? `${etiqueta}: ` : ''}${numero}${principal}`;
                        },
                        validation: { length: { min: 1 } },
                    }
                ),
                correo: fields.text({
                    label: 'Correo electrónico (Opcional)',
                    description: 'Si lo dejas vacío, no se mostrará en la página de contacto.',
                }),
                redes: fields.object(
                    {
                        facebook: fields.text({
                            label: 'Facebook',
                            description: 'URL completa (déjalo vacío si no usas Facebook)',
                        }),
                        instagram: fields.text({
                            label: 'Instagram',
                            description: 'URL completa (déjalo vacío si no usas Instagram)',
                        }),
                        tiktok: fields.text({
                            label: 'TikTok',
                            description: 'URL completa (déjalo vacío si no usas TikTok)',
                        }),
                        x: fields.text({
                            label: 'X (Twitter)',
                            description: 'URL completa (déjalo vacío si no usas X)',
                        }),
                        youtube: fields.text({
                            label: 'YouTube',
                            description: 'URL completa (déjalo vacío si no usas YouTube)',
                        }),
                        threads: fields.text({
                            label: 'Threads',
                            description: 'URL completa (déjalo vacío si no usas Threads)',
                        }),
                        linkedin: fields.text({
                            label: 'LinkedIn',
                            description: 'URL completa (déjalo vacío si no usas LinkedIn)',
                        }),
                        telegram: fields.text({
                            label: 'Telegram',
                            description: 'URL completa (déjalo vacío si no usas Telegram)',
                        }),
                        googleMaps: fields.text({
                            label: 'Google Maps / Perfil de Negocio',
                            description: 'Enlace a tu ubicación en Google Maps (déjalo vacío si no aplica)',
                        }),
                    },
                    {
                        label: 'Redes Sociales',
                        description: 'Solo se mostrarán en el pie de página las redes que tengan un enlace.',
                    }
                ),
                otrasRedes: fields.array(
                    fields.object({
                        nombre: fields.text({
                            label: 'Nombre de la red o enlace',
                            description: 'Ej. Uber Eats, Rappi, Didi Food, Facebook Sucursal 2',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                        url: fields.text({
                            label: 'Enlace (URL)',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                    }),
                    {
                        label: 'Otras redes o enlaces adicionales (Opcional)',
                        description: 'Úsalo si necesitas agregar apps de reparto, otra red o una segunda sucursal.',
                        itemLabel: (props) => props.fields.nombre.value || 'Enlace adicional',
                    }
                ),
                content: fields.emptyContent({ extension: 'mdx' }),
            },
        }),
// --- CONFIGURACIÓN DE SOBRE NOSOTROS ---
        sobreNosotros: singleton({
            label: 'Sobre Nosotros',
            path: 'src/content/configuracion/sobre-nosotros',
            format: { contentField: 'content' },
            schema: {
                titulo: fields.text({
                    label: 'Título de la página (Obligatorio)',
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                subtitulo: fields.text({
                    label: 'Subtítulo (Opcional)',
                    multiline: true,
                }),
                imagen: fields.image({
                    label: 'Foto del restaurante, cocina o equipo (Opcional)',
                    directory: 'src/assets/sobre-nosotros',
                    publicPath: '../../assets/sobre-nosotros/',
                }),
                textoAlternativoImagen: fields.text({
                    label: 'Descripción de la foto (Opcional)',
                    description: 'Describe brevemente la foto para accesibilidad y Google.',
                }),
                pilares: fields.array(
                    fields.object({
                        icono: fields.select({
                            label: 'Ícono',
                            options: OPCIONES_ICONOS_PILARES,
                            defaultValue: 'leaf',
                        }),
                        titulo: fields.text({
                            label: 'Título del valor / pilar (Obligatorio)',
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                        descripcion: fields.text({
                            label: 'Descripción (Obligatorio)',
                            multiline: true,
                            validation: { isRequired: true, length: { min: 1 } },
                        }),
                    }),
                    {
                        label: 'Valores / Pilares del negocio (Opcional)',
                        itemLabel: (props) => props.fields.titulo.value || 'Nuevo valor',
                    }
                ),
                content: fields.mdx({
                    label: 'Historia y presentación (texto principal)',
                    options: {
                        image: {
                            directory: 'src/assets/sobre-nosotros',
                            publicPath: '../../assets/sobre-nosotros/',
                        },
                    },
                }),
            },
        }),
// --- CONFIGURACIÓN DE TÉRMINOS Y CONDICIONES ---
        terminos: singleton({
            label: 'Términos y Condiciones',
            path: 'src/content/configuracion/terminos',
            format: { contentField: 'content' },
            schema: {
                titulo: fields.text({
                    label: 'Título de la página (Obligatorio)',
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                descripcionSeo: fields.text({
                    label: 'Descripción corta para buscadores (Opcional)',
                    multiline: true,
                }),
                ultimaActualizacion: fields.text({
                    label: 'Última actualización (Opcional)',
                    description: 'Ej. Diciembre 2026',
                }),
                content: fields.mdx({
                    label: 'Contenido de Términos y Condiciones',
                }),
            },
        }),
    },
    collections: {
// --- COLECCIÓN DE PRODUCTOS ---
        productos: collection({
            label: 'Productos',
            slugField: 'nombre', // El nombre del archivo se generará a partir del nombre del producto
            path: 'src/content/productos/*',
            format: { contentField: 'content' }, // Separa el frontmatter del contenido Markdown
            schema: {
                nombre: fields.slug({
                    name: {
                        label: 'Nombre del Producto *',
                        validation: { isRequired: true, length: { min: 1 } },
                    },
                }),
                descripcion: fields.text({
                    label: 'Descripción corta *',
                    multiline: true,
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                precio: fields.number({
                    label: 'Precio original ($) *',
                    defaultValue: 0,
                    validation: { isRequired: true, min: 0 },
                }),
                precioDescuento: fields.number({
                    label: 'Precio de oferta (Dejar vacío si no aplica)',
                    validation: { min: 1 },
                }),
                promocion: fields.select({
                    label: 'Promoción especial (2x1, 3x2)',
                    description: 'Selecciona si el producto tiene una promoción por cantidad',
                    options: [
                        { label: 'Ninguna', value: 'ninguna' },
                        { label: '2x1 (Lleva 2, paga 1)', value: '2x1' },
                        { label: '3x2 (Lleva 3, paga 2)', value: '3x2' },
                    ],
                    defaultValue: 'ninguna',
                }),
                categorias: fields.array(
                    fields.text({
                        label: 'Categoría',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Categorías (Si se deja vacío se asignará "General")',
                        itemLabel: (props) => props.value || 'Nueva categoría',
                    }
                ),
                subcategorias: fields.array(
                    fields.text({
                        label: 'Subcategoría',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Subcategorías (Opcional)',
                        itemLabel: (props) => props.value || 'Nueva subcategoría',
                    }
                ),
// Keystatic guardará las imágenes directamente en tu carpeta de assets
                imagenPrincipal: fields.image({
                    label: 'Imagen Principal (Si se deja vacía se usará un Placeholder automático)',
                    directory: 'src/assets/productos',
                    publicPath: '../../assets/productos/',
                }),
                imagenesSecundarias: fields.array(
                    fields.image({
                        label: 'Imagen',
                        directory: 'src/assets/productos',
                        publicPath: '../../assets/productos/',
                        validation: { isRequired: true },
                    }),
                    {
                        label: 'Galería Secundaria (Máximo 5 fotos)',
                        validation: { length: { max: 5 } },
                    }
                ),
                disponibilidad: fields.checkbox({ label: '¿Hay stock disponible?', defaultValue: true }),
                destacado: fields.checkbox({ label: '¿Mostrar en el Hero de la portada?', defaultValue: false }),
// Este es el campo grande de texto donde el cliente puede escribir el detalle usando negritas, listas, etc.
                content: fields.mdx({
                    label: 'Detalles completos del producto',
                    options: {
                        image: {
                            directory: 'src/assets/productos',
                            publicPath: '../../assets/productos/',
                        },
                    },
                }),
            },
        }),
// --- COLECCIÓN DEL BLOG / AVISOS ---
        blog: collection({
            label: 'Avisos y Blog',
            slugField: 'title',
            path: 'src/content/avisos/*',
            format: { contentField: 'content' },
            schema: {
                title: fields.slug({
                    name: {
                        label: 'Título del artículo *',
                        validation: { isRequired: true, length: { min: 1 } },
                    },
                }),
                seoTitle: fields.text({ label: 'Título SEO (Opcional - para Google)' }),
                description: fields.text({
                    label: 'Resumen (Descripción para tarjetas) *',
                    multiline: true,
                    validation: { isRequired: true, length: { min: 1 } },
                }),
                pubDate: fields.date({
                    label: 'Fecha de publicación *',
                    defaultValue: { kind: 'today' },
                    validation: { isRequired: true },
                }),
                updatedDate: fields.date({ label: 'Fecha de actualización (Opcional)' }),
                heroImage: fields.image({
                    label: 'Imagen de Portada (Opcional)',
                    directory: 'src/assets/blog',
                    publicPath: '../../assets/blog/',
                }),
                author: fields.text({ label: 'Autor', defaultValue: SITE_PROPIETARIO }),
                categoria: fields.text({ label: 'Categoría (Opcional)' }),
                tags: fields.array(
                    fields.text({
                        label: 'Etiqueta',
                        validation: { isRequired: true, length: { min: 1 } },
                    }),
                    {
                        label: 'Etiquetas (Opcional)',
                        itemLabel: (props) => props.value || 'Nueva etiqueta',
                    }
                ),
                draft: fields.checkbox({ label: 'Borrador (Ocultar al público)', defaultValue: false }),
                destacado: fields.checkbox({ label: '¿Fijar en portada del blog?', defaultValue: false }),
                tiempoLectura: fields.number({
                    label: 'Tiempo estimado de lectura en minutos (Opcional)',
                    validation: { min: 1 },
                }),
                content: fields.mdx({
                    label: 'Contenido del artículo',
                    options: {
                        image: {
                            directory: 'src/assets/blog',
                            publicPath: '../../assets/blog/',
                        },
                    },
                }),
            },
        }),
    },
});
