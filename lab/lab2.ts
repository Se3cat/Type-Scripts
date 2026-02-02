
enum Rate {
  low = 'Thấp',
  medium = 'Trung bình',
  hight = 'Cao'
}

type Product = {
  name: string;
  price: number;
  sale: boolean;
  rate: Rate;
};


let listProducts: Product[] = [
  { name: 'Sản phẩm A', price: 3, sale: true, rate: Rate.low },
  { name: 'Sản phẩm B', price: 10, sale: false, rate: Rate.medium },
  { name: 'Sản phẩm C', price: 7, sale: true, rate: Rate.hight },
  { name: 'Sản phẩm D', price: 5, sale: true, rate: Rate.medium },
  { name: 'Sản phẩm E', price: 12, sale: false, rate: Rate.hight },
];

type ProWithDes = Product &{description: string};

function addDes(product:Product[]):ProWithDes[]{
    return product.map(product => ({...product, description: product.price > 5 ? 'Tốt' : 'Bình thường'}));
}


function displayProducts(products: ProWithDes[]): void {
  products.forEach(p => {
    console.log(
      `Tên: ${p.name} | Giá: ${p.price} | Sale: ${p.sale ? 'Có' : 'Không'} | Đánh giá: ${p.rate} | Mô tả: ${p.description}`
    );
  });
}

function totalPrice(products: Product[]): number {
  return products.reduce((sum, p) => sum + p.price, 0);
}

function filterSaleProducts(products: Product[]): Product[] {
  return products.filter(
    p =>
      p.sale === true &&
      (p.rate === Rate.medium || p.rate === Rate.hight)
  );
}

const productsWithDes = addDes(listProducts);


console.log('Danh sách sản phẩm: ');
displayProducts(productsWithDes);

console.log('Tổng giá bán:', totalPrice(listProducts));

console.log('Sản phẩm đang sale & đánh giá từ Trung bình trở lên: ');
console.log(filterSaleProducts(listProducts));