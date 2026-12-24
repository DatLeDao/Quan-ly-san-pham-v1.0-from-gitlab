// Import class Product để tạo đối tượng sản phẩm
import { Product } from "./product.js";

// Import hàm lấy dữ liệu API và hàm lọc sản phẩm theo danh mục
import { fetchProducts, filterProductsByCategory } from "./productService.js";

// Mảng lưu danh sách sản phẩm lấy từ API
let products = [];

// Lấy các phần tử HTML thông qua ID
const loadBtn = document.getElementById("loadBtn");
const categorySelect = document.getElementById("categorySelect");
const productList = document.getElementById("productList");

// Khi nhấn nút, gọi hàm loadProducts()
loadBtn.addEventListener("click", loadProducts);

// Khi danh mục thay đổi, gọi hàm filterProducts()
categorySelect.addEventListener("change", filterProducts);

// Hàm lấy dữ liệu sản phẩm từ API
async function loadProducts() {
    // Gọi fetchProducts() để lấy dữ liệu và lưu vào mảng products
    products = await fetchProducts();

    // Kiểm tra nếu không có sản phẩm
    if (products.length === 0) {
        productList.innerHTML = "<p>Không có dữ liệu sản phẩm!</p>";
        return; // Dừng hàm nếu không có dữ liệu
    }

    // Hiển thị danh sách danh mục vào thẻ select
    displayCategories();

    // Hiển thị toàn bộ sản phẩm lên trang web
    displayProducts(products);
}

// Hàm hiển thị danh sách danh mục sản phẩm
function displayCategories() {
    // Tạo mảng rỗng để lưu các danh mục không trùng lặp
    const categories = [];

    // Duyệt từng sản phẩm trong mảng products
    products.forEach((product) => {
        // Kiểm tra danh mục đã tồn tại trong categories chưa
        if (!categories.includes(product.category)) {
            // Nếu chưa tồn tại thì thêm vào mảng categories
            categories.push(product.category);
        }
    });

    // Xóa các option cũ và thêm option "Tất cả sản phẩm"
    categorySelect.innerHTML = '<option value="all">Tất cả sản phẩm</option>';

    // Duyệt mảng categories để thêm từng danh mục vào select
    categories.forEach((category) => {
        // Thêm một option tương ứng với mỗi danh mục
        categorySelect.innerHTML += `
            <option value="${category}">${category}</option>
        `;
    });
}

// Hàm lọc sản phẩm khi người dùng chọn danh mục
function filterProducts() {
    // Lấy giá trị danh mục đang được chọn trong select
    const category = categorySelect.value;

    // Gọi hàm filterProductsByCategory() để lọc sản phẩm
    const filteredProducts = filterProductsByCategory(products, category);

    // Hiển thị danh sách sản phẩm sau khi lọc
    displayProducts(filteredProducts);
}

// Hàm nhận vào một mảng sản phẩm và hiển thị lên trang web
function displayProducts(productData) {
    // Xóa danh sách sản phẩm cũ trước khi hiển thị
    productList.innerHTML = "";

    // Duyệt từng sản phẩm trong mảng productData
    productData.forEach(function (item) {
        // Tạo đối tượng Product từ dữ liệu API
        const product = new Product(
            item.id,
            item.title,
            item.price,
            item.category,
            item.description,
            item.image
        );

        // Gọi getProductInfo() để lấy HTML thông tin sản phẩm
        // Sau đó thêm nội dung vào phần tử productList
        productList.innerHTML += product.getProductInfo();
    });
}