import { getMenu } from "@/services/menu.services";
import { useQuery } from "@tanstack/react-query";

function MenuPage() {
  const {
    data: menu,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["menu"],
    queryFn: getMenu,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-stone-500">Loading menu...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-red-500">
          {error.message || "Something went wrong"}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 px-5 py-10 sm:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Menu heading */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-black tracking-tight text-stone-900 sm:text-5xl">
            Our Menu
          </h1>
          <p className="mt-3 text-stone-500">
            Choose from our delicious selection of handcrafted pizzas.
          </p>
        </div>

        {/* Pizza grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {menu?.map((pizza) => (
            <div
              key={pizza.id}
              className={`overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
                pizza.soldOut ? "opacity-70" : ""
              }`}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={pizza.imageUrl}
                  alt={pizza.name}
                  className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${
                    pizza.soldOut ? "grayscale" : ""
                  }`}
                />
                {pizza.soldOut && (
                  <span className="absolute right-3 top-3 rounded-full bg-stone-900 px-3 py-1.5 text-xs font-bold text-white">
                    Sold Out
                  </span>
                )}
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h2 className="text-lg font-bold text-stone-900">
                    {pizza.name}
                  </h2>

                  <span className="shrink-0 text-lg font-black text-orange-600">
                    ${pizza.unitPrice}
                  </span>
                </div>

                <p className="mb-5 min-h-12 text-sm leading-6 text-stone-500">
                  {pizza.ingredients.join(", ")}
                </p>

                <button
                  disabled={pizza.soldOut}
                  className="w-full rounded-xl bg-stone-900 py-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-stone-300"
                >
                  {pizza.soldOut ? "Currently Unavailable" : "Add to Cart"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MenuPage;
