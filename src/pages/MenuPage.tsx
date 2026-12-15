import CartOverview from "@/components/features/cart/CartOverview";
import MenuItem from "@/components/features/menu/MenuItem";
import { useAppSelector } from "@/redux/hooks";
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

  const cart = useAppSelector((state) => state.cart.cart);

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
            <MenuItem key={pizza.id} pizza={pizza} />
          ))}
        </div>
      </div>
      {cart.length > 0 && <CartOverview />}
    </div>
  );
}

export default MenuPage;
