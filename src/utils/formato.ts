const formatoEntero = new Intl.NumberFormat('es-MX', {
	minimumFractionDigits: 0,
	maximumFractionDigits: 2,
});

const formatoDecimales = new Intl.NumberFormat('es-MX', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

export function formatearPrecio(monto: number, siempreDecimales = false): string {
	const valor = Number.isFinite(monto) ? monto : 0;
	const numeroFormateado =
		siempreDecimales || !Number.isInteger(valor)
			? formatoDecimales.format(valor)
			: formatoEntero.format(valor);
	return `$${numeroFormateado}`;
}

export function acortarDescripcionSeo(texto: string | undefined, fallback: string, maxLength = 160): string {
	const limpia = (texto || '').replace(/\s+/g, ' ').trim();
	if (!limpia) return fallback;
	if (limpia.length <= maxLength) return limpia;
	const recorte = limpia.slice(0, maxLength - 3).replace(/\s+\S*$/, '');
	return `${recorte || limpia.slice(0, maxLength - 3)}...`;
}
