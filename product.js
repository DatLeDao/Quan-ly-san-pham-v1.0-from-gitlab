export class Product {
    constructor(id, title, price, category, description, image) {
        this.id = id;
        this.title = title;
        this.price = price;
        this.category = category;
        this.description = description;
        this.image = image;
    }

    getProductInfo() {
        return `
            <div>
                <h3>${this.title}</h3>
                <img src="${this.image}" width="100">
                <p><strong>ID:</strong> ${this.id}</p>
                <p><strong>Price:</strong> $${this.price}</p>
                <p><strong>Category:</strong> ${this.category}</p>
                <p><strong>Description:</strong> ${this.description}</p>
                <hr>
            </div>
        `;
    }
}