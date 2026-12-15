import { useAppDispatch } from "@/redux/hooks";
import {
  decrementQuantity,
  incrementQuantity,
  removeFromCart,
  type CartPizza,
} from "@/redux/slices/cartSlice";
import { Trash } from "lucide-react";

function CartItem({ item }: { item: CartPizza }) {
  const dispatch = useAppDispatch();
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-gray-300 pb-4">
      <span className="font-bold">
        {item.quantity}× {item.name}
      </span>

      <div className="flex items-center gap-3">
        <span className="font-bold mr-1">€{item.totalPrice.toFixed(2)}</span>

        <button
          onClick={() => dispatch(decrementQuantity(item.pizzaId))}
          className="w-7 h-9 rounded-full bg-yellow-500 text-white font-bold hover:bg-yellow-600"
        >
          -
        </button>

        <span className="font-bold">{item.quantity}</span>

        <button
          onClick={() => dispatch(incrementQuantity(item.pizzaId))}
          className="w-7 h-9 rounded-full bg-yellow-500 text-white font-bold hover:bg-yellow-600"
        >
          +
        </button>

        <button
          onClick={() => dispatch(removeFromCart(item.pizzaId))}
          className="ml-1 flex items-center justify-center w-12 h-9 rounded-full bg-yellow-500 text-white hover:bg-yellow-600"
        >
          <Trash />
        </button>
      </div>
    </div>
  );
}

export default CartItem;
