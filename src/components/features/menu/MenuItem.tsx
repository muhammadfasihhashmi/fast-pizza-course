import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  addToCart,
  decrementQuantity,
  getQuantityById,
  incrementQuantity,
  removeFromCart,
} from "@/redux/slices/cartSlice";
import type { Pizza } from "@/types/menu.types";
import { Button } from "@base-ui/react/button";
import { Trash } from "lucide-react";

function MenuItem({ pizza }: { pizza: Pizza }) {
  const { id, imageUrl, ingredients, name, soldOut, unitPrice } = pizza;
  const dispatch = useAppDispatch();
  const cart = useAppSelector((state) => state.cart.cart);
  const quantity = useAppSelector(getQuantityById(id));

  function handleDelete(id: number) {
    dispatch(removeFromCart(id));
  }
  function handleAddtoCArt() {
    const item = {
      pizzaId: id,
      name,
      quantity: 1,
      unitPrice,
      totalPrice: unitPrice,
      ingredients,
      soldOut,
    };
    dispatch(addToCart(item));
  }

  function handleIncrement(id: number) {
    dispatch(incrementQuantity(id));
  }
  function handleDecrement(id: number) {
    dispatch(decrementQuantity(id));
  }
  return (
    <div
      key={id}
      className={`overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg ${
        soldOut ? "opacity-70" : ""
      }`}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-stone-100">
        <img
          src={imageUrl}
          alt={name}
          className={`h-full w-full object-cover transition duration-500 hover:scale-105 ${
            soldOut ? "grayscale" : ""
          }`}
        />
        {soldOut && (
          <span className="absolute right-3 top-3 rounded-full bg-stone-900 px-3 py-1.5 text-xs font-bold text-white">
            Sold Out
          </span>
        )}
      </div>

      {/* Details */}
      <div className="p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <h2 className="text-lg font-bold text-stone-900">{name}</h2>

          <span className="shrink-0 text-lg font-black text-orange-600">
            ${unitPrice}
          </span>
        </div>

        <p className="mb-5 min-h-12 text-sm leading-6 text-stone-500">
          {ingredients.join(", ")}
        </p>

        <div className="flex gap-2">
          {cart.length > 0 && quantity > 0 && (
            <div className="flex gap-2 items-center">
              <Button
                className="py-2 px-4 rounded-xl bg-black text-white "
                onClick={() => handleDecrement(id)}
              >
                -
              </Button>
              <span className="font-medium text-lg">{quantity}</span>
              <Button
                className="py-2 px-4 rounded-xl bg-black text-white "
                onClick={() => handleIncrement(id)}
              >
                +
              </Button>
            </div>
          )}
          {cart.length > 0 && !soldOut && quantity > 0 && (
            <Button onClick={() => handleDelete(id)}>
              <Trash />
            </Button>
          )}
          <button
            disabled={soldOut}
            className="w-full rounded-xl bg-stone-900 py-3 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-stone-300"
            onClick={handleAddtoCArt}
          >
            {soldOut ? "Currently Unavailable" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MenuItem;
