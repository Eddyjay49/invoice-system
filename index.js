
// Item class represents a single item in the invoice
class Item {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.price * this.quantity;
  }

  updateQuantity(qty) {
    this.quantity = qty;
  }
}

// Invoice class represents the invoice which contains multiple items
class Invoice {
  static count = 0;

  constructor(id) {
    this.id = id;
    this.items = [];
    this.totalAmount = 0;

    Invoice.count++;
  }

  addItem(item) {
    this.items.push(item);
  }

  calculateTotal() {
    this.totalAmount = this.items.reduce((sum, item) => {
      return sum + item.getTotalPrice();
    }, 0);

    return this.totalAmount;
  }

  static getInvoiceCount() {
    return Invoice.count;
  }
}


// Example usage
const item1 = new Item("Pen", 100, 2);
const item2 = new Item("Book", 500, 1);

const invoice1 = new Invoice(1);

invoice1.addItem(item1);
invoice1.addItem(item2);

console.log("Total:", invoice1.calculateTotal());
console.log("Total invoices:", Invoice.getInvoiceCount());