export async function fetchProducts() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");

        if (!response.ok) {
            throw new Error("Không thể lấy dữ liệu sản phẩm!");
        }

        const products = await response.json();

        return products;

    } catch (error) {
        console.log(error);
        return [];
    }
}

export function filterProductsByCategory(products, category) {
    if (category === "all") {
        return products;
    }

    return products.filter((product) => {
        return product.category === category;
    });
}