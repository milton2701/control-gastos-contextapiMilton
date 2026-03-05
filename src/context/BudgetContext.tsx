import { createContext, type Dispatch, type ReactNode, useMemo, useReducer } from "react";
import {
  BudgetReducer,
  initialState,
  type BudgetActions,
  type BudgetState,
} from "../reducers/budget-reducer";

type BudgetContextProps = {
  state: BudgetState;
  dispatch: Dispatch<BudgetActions>;
  totalExpenses: number;
  availableBudget: number;
};

type BudgetProviderProps = {
  children: ReactNode;
};

export const BudgetContext = createContext<BudgetContextProps>(null!);

export const BudgetProvider = ({ children }: BudgetProviderProps) => {
  const [state, dispatch] = useReducer(BudgetReducer, initialState);
   const totalExpenses = useMemo(() => {
      // TOTAL = LO ACUMULADO DE GASTOS, SE CALCULA SUMANDO EL MONTO DE CADA
      // GASTO EN EL ARRAY DE GASTOS
      return state.expenses.reduce((total, exp) => total + exp.amount, 0)
    }, [state.expenses])
    const availableBudget = state.budget - totalExpenses

  return (
    <BudgetContext.Provider
      value={{
        state,
        dispatch,
        totalExpenses,
        availableBudget
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
};