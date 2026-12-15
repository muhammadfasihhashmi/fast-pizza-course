import CartItem from "@/components/features/cart/CartItem";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { clearCart } from "@/redux/slices/cartSlice";

function CartPage() {
  const cart = useAppSelector((state) => state.cart.cart);
  const name = useAppSelector((state) => state.user.userName);
  const dispatch = useAppDispatch();
  return (
    <div className="w-full min-h-[300px] px-5 md:px-10 py-4 font-mono text-gray-700">
      {/* Back to menu */}
      <a
        href="/menu"
        className="inline-flex items-center gap-2 text-base font-bold"
      >
        <span className="text-2xl">←</span>
        Back to menu
      </a>

      {/* Heading */}
      <h2 className="mt-5 mb-14 text-xl font-bold">Your cart, {name}</h2>

      {/* Cart Item */}
      <ul>
        {cart.map((item) => (
          <CartItem key={item.pizzaId} item={item} />
        ))}
      </ul>

      {/* Cart Footer */}
      <div className="mt-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex flex-wrap gap-3">
          <button className="rounded-full bg-yellow-400 px-6 py-4 font-bold text-white hover:bg-yellow-500">
            ORDER PIZZAS
          </button>

          <button
            onClick={() => dispatch(clearCart())}
            className="rounded-full border-2 border-slate-500 px-6 py-4 font-bold text-slate-500 hover:bg-slate-100"
          >
            CLEAR CART
          </button>
        </div>

        <h3 className="text-lg font-bold">Total Price : €12.00</h3>
      </div>
    </div>
  );
}

export default CartPage;
