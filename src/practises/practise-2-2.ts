type ProductStatus = "active" | "inactive" | "draft";

interface Product {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    categoryId: number;
    stock: number;
    rating?: number;
    sku: string;
    slug: string;
    status: ProductStatus;
    createdAt: Date;
}

type CreateProductData = Omit<Product, "id" | "rating" | "createdAt">;

type UpdateProductData = Partial<CreateProductData>;

const products: Product[] = [
    {
        id: 54255,
        title: "گوشی موبایل سامسونگ Galaxy S24",
        price: 48500000,
        description: "حافظه ۲۵۶ گیگ، رم ۸ گیگ، دوربین ۵۰ مگاپیکسل",
        image: "https://example.com/images/samsung-s24.jpg",
        categoryId: 10,
        stock: 14,
        rating: 4.8,
        sku: "SAM-S24-256",
        slug: "samsung-galaxy-s24",
        status: "active",
        createdAt: new Date("2026-12-01"),
    },
    {
        id: 54256,
        title: "لپ‌تاپ اپل MacBook Air M3",
        price: 72000000,
        description: "چیپ M3، رم ۱۶ گیگ، SSD یک ترابایت",
        image: "https://example.com/images/macbook-air-m3.jpg",
        categoryId: 11,
        stock: 5,
        rating: 4.9,
        sku: "APP-MBA-M3-1TB",
        slug: "macbook-air-m3",
        status: "active",
        createdAt: new Date("2026-12-05"),
    },
    {
        id: 54257,
        title: "هدفون بی‌سیم سونی WH-1000XM5",
        price: 14800000,
        description: "نویز کنسلینگ فعال، باتری ۳۰ ساعته",
        image: "https://example.com/images/sony-xm5.jpg",
        categoryId: 12,
        stock: 0,
        rating: 4.7,
        sku: "SON-WH1000XM5",
        slug: "sony-wh-1000xm5",
        status: "inactive",
        createdAt: new Date("2026-12-05"),
    },
     {
        id: 54258,
        title: "کیبورد مکانیکال لاجیتک G Pro",
        price: 5900000,
        description: "سوییچ قابل تعویض، نورپردازی RGB",
        image: "https://example.com/images/logitech-gpro.jpg",
        categoryId: 12,
        stock: 32,
        sku: "LOG-GPRO-RGB",
        slug: "logitech-g-pro",
        status: "draft",
        createdAt: new Date("2026-12-28"),
    },
]

let nextProductId = 54259;
/////////////ADD Product
const addProduct = (data: CreateProductData) : Product  => {
    const newData: Product = {
        id: nextProductId++,
        createdAt: new Date(),
        ...data
    }
    products.push(newData);
    return newData
}

addProduct({
    title: "ساعت رولکس مردانه",
    price: 65800000000,
    description: "ساعت رولکس مردانه با موتور اصل",
    categoryId: 15,
    image: "https://example.com/images/logitech-gpro.jpg",
    sku: "wth-544",
    slug: "watch-men-rolex",
    status: "active",
    stock: 15
})

//////////////Rate Product
const rateProduct = (id:number, rating: number) : boolean => {
  const product = products.find(p => p.id === id);
  if(!product) return false;

  if(rating < 0 || rating > 5) return false;

  product.rating = rating;
  return true;
}
rateProduct(54257, 3);
///////////////////UPDATE Product
const updateProduct = (id:number, updates: UpdateProductData) : boolean => {
  const product = products.find(p => p.id === id);
  if(!product) return false;
  
  Object.assign(products,updates);
  return true;
}
////////////////////FIND Product By ID
const findProductById = (id:number) : Product | undefined => {
    const product = products.find(p => p.id === id);

    if(!product) {
        console.log("SOORY! User Not Found");
    } else {
        return product;
    }
}

findProductById(54255);

//////////////////////DELETE Product
const deleteProduct = (id: number) : boolean => {
    const findIdx = products.findIndex(p => p.id === id);
    if(!findIdx) return false;

    products.splice(findIdx,1);
    return true;
}

deleteProduct(54257);



