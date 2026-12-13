export function ordenarProductos<T extends { data: { disponibilidad: boolean; nombre: string } }>(
	productos: T[]
): T[] {
	return [...productos].sort((a, b) => {
		if (a.data.disponibilidad !== b.data.disponibilidad) {
			return a.data.disponibilidad ? -1 : 1;
		}
		return a.data.nombre.localeCompare(b.data.nombre, 'es', { sensitivity: 'base' });
	});
}
