import ProductList, { Product } from "@/components/ProductList";

export default function Home() {
  
const catalogData: Product[] =[
    { 
      id: 1, 
      title: "Умная колонка", 
      description: "Голосовой помощник с Алисой", 
      price: 4990, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1732645683159-7480e860c842?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 2, 
      title: "Игровая мышь", 
      description: "RGB подсветка, 10000 DPI", 
      price: 2500, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1613141412501-9012977f1969?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwbW91c2V8ZW58MHx8MHx8fDA%3D" 
    },
    { 
      id: 3, 
      title: "Механическая клавиатура", 
      description: "Свичи Cherry MX Red", 
      price: 7500, 
      isAvailable: false, 
      imageUrl: "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 4, 
      title: "Монитор 27\"", 
      description: "IPS матрица, 144Hz, 1ms", 
      price: 21000, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1590212151175-e58edd96185b?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 5, 
      title: "Коврик для мыши", 
      description: "Размер XXL, прошитые края", 
      price: 900, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1650566301820-ded93a1bb635?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 6, 
      title: "Беспроводные наушники", 
      description: "Шумоподавление (ANC)", 
      price: 12000, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1672925216556-c995d23aab2e?q=80&w=1454&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 7, 
      title: "Веб-камера 4K", 
      description: "Стереомикрофон, автофокус", 
      price: 8500, 
      isAvailable: false, 
      imageUrl: "https://images.unsplash.com/photo-1623949556303-b0d17d198863?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 8, 
      title: "Внешний жесткий диск", 
      description: "Объем 2 ТБ, USB 3.0", 
      price: 5400, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1653179767378-98bb414f9bfd?q=80&w=861&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 9, 
      title: "USB Хаб", 
      description: "7 портов USB 3.0, Type-C", 
      price: 1500, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1760376789487-994070337c76?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 10, 
      title: "Кресло геймерское", 
      description: "Экокожа, механизм качания", 
      price: 15000, 
      isAvailable: true, 
      imageUrl: "https://images.unsplash.com/photo-1670946839270-cc4febd43b09?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 11, 
      title: "Микрофон студийный", 
      description: "USB подключение, поп-фильтр", 
      price: 6500, 
      isAvailable: false, 
      imageUrl: "https://images.unsplash.com/photo-1689771455000-7ca175aa03fe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
    { 
      id: 12, 
      title: "Сетевой фильтр", 
      description: "5 розеток, защита от скачков", 
      price: 1200, 
      isAvailable: true, 
      imageUrl: "https://plus.unsplash.com/premium_photo-1723489229927-de29ff7392f5?q=80&w=1438&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
    },
  ];
  return (
    <main className="min-h-screen p-10 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold mb-8 text-slate-900 tracking-tight">
          Каталог электроники
        </h1>
        
        <ProductList products={catalogData} />
      </div>
    </main>
  );
}