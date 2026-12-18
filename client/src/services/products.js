export async function getProducts(signal) {
    const response = await fetch("/api/products", { signal });
    if (!response.ok) throw new Error("No se pudieron cargar las ofertas.");
    return response.json();
}
