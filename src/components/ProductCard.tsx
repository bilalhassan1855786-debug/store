type Product = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-white rounded-2xl shadow hover:shadow-xl overflow-hidden">
      
      <img
        src={product.image}
        alt={product.title}
        className="h-48 w-full object-cover"
      />

      <div className="p-4">
        <h3 className="font-semibold text-gray-800">
          {product.title}
        </h3>

        <p className="text-gray-500 text-sm">
          {product.category}
        </p>

        <div className="flex justify-between mt-3">
          <span className="text-indigo-600 font-bold">
            ${product.price}
          </span>

          <button className="bg-indigo-100 px-3 py-1 rounded-lg">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}