import type { MenuResponse } from "@/types/menu.types";

const API_URL = "https://react-fast-pizza-api.onrender.com/api";

export async function getMenu() {
  try {
    const response = await fetch(`${API_URL}/menu`);
    if (!response.ok) throw new Error("some thing went wrong");
    const data: MenuResponse = await response.json();
    if (data.status === "fail") throw new Error(data.message);
    return data.data;
  } catch (error) {
    console.error("Error fetching menu:", error);
    throw error;
  }
}
