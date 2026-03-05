import type { Expense } from "../types"
import { 
  LeadingActions,
  SwipeableList, 
  SwipeableListItem,
  SwipeAction,
  TrailingActions

 } from 'react-swipeable-list'
import 'react-swipeable-list/dist/styles.css'
import { formatDate } from '../helpers/index'
import { useMemo } from "react"
import { categories } from "../data/Categories"
import AmountDisplay from './AmountDisplay'
import { useBudget } from "../hooks/useBudget"

// NOTA: AL MOMENTO DE INSTALAR  LA  LIBRERIA REACT SWIPEBLE LIST,  TAMBIEN SE NECESITA INSTALAR
// LA DEPENDENCIA prop-types PARA QUE FUNCIONE CORRECTAMENTE,  SI NO SE INSTALA,  LA APLICACION 
// NO SE EJECUTARA CORRECTAMENTE. CODIGO DE INSTALACION: npm install prop-types

type ExpenseDetailProps = {
  expense: Expense
}

export default function ExpenseDetail({ expense }: ExpenseDetailProps)  {
  const categoryInfo = useMemo(
    () => categories.find(cat => cat.id === expense.category)!,
    [expense.category]
  )
  const {dispatch} = useBudget()

  const leadingActions = () => (
    <LeadingActions>
      <SwipeAction
        onClick={() =>{dispatch({type: 'get-expense-by-id', payload: {id: expense.id}})}}
      >
        Actualizar
      </SwipeAction>
    </LeadingActions>
  )

  const trailingActions = () => (
    <TrailingActions>
      <SwipeAction
        onClick={() =>{dispatch({type: 'delete-expense', payload: {id: expense.id}})}}
        destructive={true}
      >
        Eliminar
      </SwipeAction>  
    </TrailingActions>
  )

  return (
    <SwipeableList>
      <SwipeableListItem
        maxSwipe={1}
        leadingActions={leadingActions()}
        trailingActions={trailingActions()}
      >
        <div className="bg-white p-10 rounded-lg shadow-lg mb-0 border-b flex gap-5 w-full items-center">
          <div>
            <img
              className="w-20"
              src={`/icono_${categoryInfo.icon}.svg`}
              alt={categoryInfo.name}
            />
          </div>
          <div className="flex-1 space-y-2">
            <p className="text-lg font-bold">{categoryInfo.name}</p>
            <p className="text-lg">{expense.expenseName}</p>
            <p className="text-sm text-gray-500">{formatDate(expense.date!.toString())}</p>
          </div>
          <AmountDisplay amount={expense.amount} />
        </div>
      </SwipeableListItem>
    </SwipeableList>
  )
}
