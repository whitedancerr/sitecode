"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

// 1. ОБНОВЛЯЕМ ИНТЕРФЕЙС
export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  isAvailable: boolean;
  imageUrl: string; // <-- ДОБАВИЛИ НОВОЕ ПОЛЕ ДЛЯ КАРТИНКИ (строка)
}

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        // Добавили класс overflow-hidden, чтобы картинка не вылезала за скругленные края карточки
        <Card key={product.id} className="flex flex-col justify-between overflow-hidden">
          
          {/* 2. ДОБАВЛЯЕМ КАРТИНКУ ВЕРХУ КАРТОЧКИ */}
          <div className="w-full h-48 bg-slate-200">
            <img
              src={product.imageUrl}
              alt={product.title}
              // object-cover делает так, чтобы картинка красиво заполняла блок, не искажая пропорции
              className="w-full h-full object-cover" 
            />
          </div>
          
          <CardHeader>
            <CardTitle>{product.title}</CardTitle>
            <CardDescription>{product.description}</CardDescription>
          </CardHeader>

          <CardContent>
            <p className="text-xl font-bold">{product.price} ₽</p>
            <p className={`mt-1 font-medium ${product.isAvailable ? "text-green-600" : "text-red-500"}`}>
              {product.isAvailable ? "В наличии" : "Нет в наличии"}
            </p>
          </CardContent>

          <CardFooter>
            <button 
              disabled={!product.isAvailable}
              className="w-full bg-slate-900 text-white py-2 rounded-md disabled:bg-slate-300 transition-colors hover:bg-slate-800"
            >
              Купить
            </button>
          </CardFooter>

        </Card>
      ))}
    </div>
  );
}