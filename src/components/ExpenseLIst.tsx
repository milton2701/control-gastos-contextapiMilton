import { useMemo } from "react"
import { useBudget } from "../hooks/useBudget"
import ExpenseDetail from "./ExpenseDetail"


export default function ExpenseList() {
  const {state} = useBudget()

  const filteredExpenses = state.categoryId ? state.expenses.filter(expense => expense.category === state.categoryId) : state.expenses
  const isEmpty = useMemo(() => filteredExpenses.length === 0, [state.expenses])



  return (
    <div>
      {isEmpty ? (
        <p className="text-center text-gray-500">No hay gastos registrados</p>
      ) : (
        <ul className="divide-y divide-gray-200">
          {filteredExpenses.map(expense => (
            <ExpenseDetail
              key={expense.id}
              expense= {expense}
            />
          ))}
        </ul>
      )}
    </div>
  )
}
