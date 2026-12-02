import { Input } from "@/components/ui/input";
import { useAppSelector } from "@/redux/hooks";
import { Search } from "lucide-react";

function Header() {
  const name = useAppSelector((state) => state.user.userName);
  return (
    <header className="flex items-center justify-between bg-yellow-500 px-6 py-3 uppercase tracking-widest">
      <a
        href="/"
        className="flex items-center gap-3 font-mono text-base font-medium text-stone-800"
      >
        <div className="h-10 w-10 rounded-full border-2 border-stone-100 bg-stone-200" />
        Fast React Pizza
      </a>

      <form className="relative w-64">
        <Input
          type="text"
          placeholder="Order ID..."
          className="h-10 rounded-full border-0 bg-yellow-100 pr-10 font-mono text-sm normal-case tracking-normal placeholder:text-stone-400 focus-visible:ring-2 focus-visible:ring-yellow-600"
        />
        <button
          type="submit"
          aria-label="Search order"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-600"
        >
          <Search className="h-5 w-5" />
        </button>
      </form>
      <div className="flex items-center gap-3 font-mono text-sm font-medium text-stone-800">
        <span className="font-semibold">{name}</span>
      </div>
    </header>
  );
}

export default Header;
