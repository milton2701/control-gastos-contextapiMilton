import {v4 as uuidv4} from 'uuid'
import type { Category, DraftExpense, Expense } from "../types"

export type BudgetActions = 
{
    // necesita que le pasen el presupuesto para actualizar el estado
    type: 'set-budget', payload: {budget: number} 
} | 
{
    // No necesito payload, solo necesito saber que se hizo click en el boton para mostrar el modal
    type: 'show-modal'
} |
{
    type: 'close-modal'
} |

{
    type: 'add-expense', 
    payload: {expense: DraftExpense}
} |
{
    type:"delete-expense",
    payload: {id: Expense ['id']}
} |
{
    type: 'get-expense-by-id',
    payload: {id: Expense ['id']}
} | 
{
    type: 'update-expense',
    payload: {expense: Expense}
} | 
{
    type: 'reset-app'
} | 
{
    type: 'filter-by-category',
    payload: {categoryId: Category['id']}
}

export type BudgetState = {
    budget: number
    showModal: boolean
    expenses: Expense[]
    editingId?: Expense['id']
    categoryId?: Category['id']
}

const initialBudget = () : number => {
    const initialBudget = localStorage.getItem('budget')
    return initialBudget ? +initialBudget : 0 
}
const localStorageExpenses = () : Expense[] => {
    const localStorageExpenses = localStorage.getItem('expenses')
    return localStorageExpenses ? JSON.parse(localStorageExpenses) : [] 
}

export const initialState: BudgetState = {
    budget: initialBudget(),
    showModal: false,
    expenses: localStorageExpenses(),
    editingId: '',
    categoryId: ''
}


const createExpense = (draftExpense: DraftExpense): Expense => {
    return {
        ...draftExpense,
        id: uuidv4()
    }
}

export const BudgetReducer = (
    state: BudgetState = initialState,
    action: BudgetActions
) => {
    if (action.type === 'set-budget') {
        return {
            ...state,
            budget: action.payload.budget
        }
    }
    if (action.type === 'show-modal') {
        return {
            ...state,
            showModal: true
        }
    }
    if (action.type === 'close-modal') {
        return {
            ...state,
            showModal: false,
            editingId: ''
        }
    }
    if (action.type === 'add-expense') {

        const expense = createExpense(action.payload.expense)

        return {
            ...state,
            expenses:[...state.expenses, 
                    expense],
            showModal: false
        }
    }
    if (action.type === 'delete-expense') {
        return {
            ...state,
            expenses: state.expenses.filter(exp => exp.id !== action.payload.id)
        }
    }
    if (action.type === 'get-expense-by-id') {
        return {
            ...state, 
            editingId: action.payload.id,
            showModal: true
        }
    }
    if (action.type === 'update-expense') {
        return {
            ...state,
            expenses: state.expenses.map(exp => exp.id === action.payload.expense.id ? action.payload.expense : exp),
            showModal: false,
            editingId: ''
        }
    }
    if (action.type === 'reset-app') {
        return {
            ...state,
            budget: 0,
            expenses: [],
            editingId: ''
        }
    }
    if (action.type === 'filter-by-category') {
        return {
            ...state,
            categoryId: action.payload.categoryId
        }
    }


    return state
}
