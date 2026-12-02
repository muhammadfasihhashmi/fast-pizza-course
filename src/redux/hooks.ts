import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "./store";

// to chnage the state every where inside the app
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
// to access the state every where inside the app
export const useAppSelector = useSelector.withTypes<RootState>();
