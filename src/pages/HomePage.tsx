import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppDispatch } from "@/redux/hooks";
import { setUserName } from "@/redux/slices/userSlice";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const dispatch = useAppDispatch();

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    dispatch(setUserName(name));
    navigate("/menu");
  }
  return (
    <>
      <main className="px-4 py-24 text-center bg-amber-300 h-[93.5vh]">
        <h1 className="mb-10 text-xl font-semibold md:text-3xl">
          The best pizza.
          <br />
          <span>Straight out of the oven, straight to you.</span>
        </h1>

        <form className="flex flex-col items-center gap-4" onSubmit={onSubmit}>
          <p className="text-sm md:text-base">
            👋 Welcome! Please start by telling us your name:
          </p>

          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="h-10 w-72 rounded-full border-stone-200 bg-stone-800/60 px-4 text-center font-mono text-stone-100 placeholder:text-stone-400 focus-visible:ring-2 focus-visible:ring-yellow-400"
          />
          {name && (
            <Button
              type="submit"
              className="rounded-full bg-yellow-400 px-6 py-5 font-mono text-sm font-semibold uppercase tracking-wide text-stone-800 hover:bg-yellow-300"
            >
              Start ordering
            </Button>
          )}
        </form>
      </main>
    </>
  );
}

export default HomePage;
