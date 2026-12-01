import { Link } from "react-router-dom";

const pizzas = [
  {
    id: 1,
    name: "Margherita",
    unitPrice: 12,
    ingredients: ["Tomato", "Mozzarella", "Basil"],
    soldOut: false,
  },
  {
    id: 2,
    name: "Capricciosa",
    unitPrice: 14,
    ingredients: ["Tomato", "Mozzarella", "Ham", "Mushrooms", "Artichokes"],
    soldOut: false,
  },
  {
    id: 3,
    name: "Romana",
    unitPrice: 15,
    ingredients: ["Tomato", "Mozzarella", "Prosciutto", "Arugula", "Parmesan"],
    soldOut: false,
  },
  {
    id: 4,
    name: "Prosciutto e Rucola",
    unitPrice: 16,
    ingredients: ["Tomato", "Mozzarella", "Prosciutto", "Arugula"],
    soldOut: true,
  },
  {
    id: 5,
    name: "Diavola",
    unitPrice: 14,
    ingredients: ["Tomato", "Mozzarella", "Spicy salami", "Chili"],
    soldOut: false,
  },
  {
    id: 6,
    name: "Vegetale",
    unitPrice: 13,
    ingredients: ["Tomato", "Mozzarella", "Peppers", "Zucchini", "Eggplant"],
    soldOut: true,
  },
];

function MenuPage() {
  return (
    <div>
      this is the link to go to home page
      <Link to="/">Home page</Link>
    </div>
  );
}

export default MenuPage;
