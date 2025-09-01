// Servicio para manejar la lógica de inventario
interface Product {
  id: string;
  name: string;
  stock: number;
}

const products: Product[] = [];

export const InventoryService = {
  addProduct: async (productData: Product) => {
    // Lógica para agregar un producto
    products.push(productData);
  },
  getLowStockAlerts: async (): Promise<Product[]> => {
    // Lógica para obtener alertas de bajo inventario
    return products.filter(product => product.stock < 5);
  },
};
