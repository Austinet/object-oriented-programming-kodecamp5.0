// Task 3 Object Oriented Programming

class ProvisionStore {
  // Private properties
  #shopName;
  #location;

  // Array variable
  products = [
    {
      id: this.generateRandomID(),
      productName: "Pepsi",
      cost: 200,
      stockStatus: this.validateStockStatus("in-stock"),
      createdAt: new Date(),
    },
    {
      id: this.generateRandomID(),
      productName: "Fanta",
      cost: 250,
      stockStatus: this.validateStockStatus("low-stock"),
      createdAt: new Date(),
    },
    {
      id: "11111",
      productName: "Tester",
      cost: 300,
      stockStatus: this.validateStockStatus("out-of-stock"),
      createdAt: new Date(),
    },
  ];

  // Constructor
  constructor(shopName, location) {
    this.#shopName = shopName;
    this.#location = location;
  }

  // Unique ID generator
  generateRandomID() {
    return Math.floor(10000 + Math.random() * 9000)
      .toString()
      .substring(0, 9);
  }

  // Validate stock status
  validateStockStatus(status) {
    const ALLOWED_STOCK_STATUS = ["in-stock", "low-stock", "out-of-stock"];
    if (!ALLOWED_STOCK_STATUS.includes(status)) {
      throw new Error(
        `Invalid Stock Status. Must be one of: ${ALLOWED_STOCK_STATUS.join(
          ", "
        )}`
      );
    }
    return status;
  }

  // View all products
  viewProducts() {
    return this.products;
  }

  // View a product by its ID
  viewProduct(id) {
    const product = this.products.filter((product) => product.id === id)[0];
    if (!product) {
      throw new Error("Product not found");
    } else {
      return product;
    }
  }

  // Add a new product
  addProduct(productName, cost, stockStatus) {
    const newProduct = {
      id: this.generateRandomID(),
      productName: productName,
      cost: cost,
      stockStatus: this.validateStockStatus(stockStatus),
      createdAt: new Date(),
    };
    this.products = [...this.products, newProduct];
    return "Product Added Successfully";
  }

  // Edit product's properties except Stock Status and ID
  editProductProperties(id, updates) {
    let product = this.products.filter((product) => product.id === id)[0];
    if (!product) {
      throw new Error("Product not found");
    } else {
      this.products = this.products.map((product) => {
        if (product.id === id) {
          return Object.keys(updates).reduce((acc, key) => {
            if (key in acc && !["id", "stockStatus"].includes(key)) {
              acc[key] = updates[key];
            }
            return acc;
          }, product);
        }
        return product;
      });

      return "Product Properties Updated Successfully";
    }
  }

  // Edit product stock status by its ID
  editProductStockStatus(id, stockStatus) {
    let product = this.products.filter((product) => product.id === id)[0];
    if (!product) {
      throw new Error("Product not found");
    }

    product = {
      ...product,
      stockStatus: this.validateStockStatus(stockStatus),
    };
    this.products = [
      ...this.products.filter((product) => product.id !== id),
      product,
    ];
    return "Product Stock Status Updated Successfully";
  }

  // Delete product by its ID
  deleteProduct(id) {
    let product = this.products.filter((product) => product.id === id)[0];
    if (!product) {
      throw new Error("Product not found");
    }

    this.products = this.products.filter((product) => product.id !== id);
    return "Product Deleted Successfully";
  }
}

const austineStore = new ProvisionStore(
  "Austine's Mini Market",
  "Warri, Delta State"
);

// console.log(austineStore);
// console.log(austineStore.viewProducts());
// console.log(austineStore.viewProduct("11111"));
// console.log(austineStore.addProduct("Bread", 700, "in-stock"));
// console.log(austineStore.editProductName("11111", "Beans"));
// console.log(austineStore.editProductCost("11111", 8000));
// console.log(
//   austineStore.editProductProperties("11111", {
//     productName: "Laptop",
//     cost: 600000,
//     stockStatus: "test",
//     id: "test",
//   })
// );
// console.log(austineStore.editProductStockStatus("11111", "low-stock"));
// console.log(austineStore.deleteProduct("11111"));
// console.log(austineStore.viewProducts());
