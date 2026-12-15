import { useAppSelector } from "@/redux/hooks";
import { ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

function CartOverview() {
  const cart = useAppSelector((state) => state.cart.cart);
  const totalQuantity = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.totalPrice, 0);
  return (
    <div className="fixed bottom-0 left-0 w-[100vw] flex justify-between h-14 items-center text-black p-6 bg-yellow-300 opacity-80">
      <p className="flex gap-3">
        <span>{totalQuantity} pizzas</span>

        <span>${totalPrice.toFixed(2)}</span>
      </p>
      <Link to={"/cart"} className="flex gap-3">
        Open cart
        <ShoppingCart />
      </Link>
    </div>
  );
}

export default CartOverview;
