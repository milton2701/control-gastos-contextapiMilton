import { categories } from "../data/Categories"
import DatePicker from 'react-date-picker';
import 'react-date-picker/dist/DatePicker.css'
import 'react-calendar/dist/Calendar.css'
import { useEffect, useState } from "react";
import type { DraftExpense, Value } from "../types";
import ErrorMessage from "./ErrorMessage";
import { useBudget } from "../hooks/useBudget";

export default function ExpenseForm() {

    const [expense, setExpense] = useState<DraftExpense>({
        expenseName: '',
        amount: 0,
        category: '',
        date: new Date()
    })
    const { dispatch, state, availableBudget } = useBudget();
    const [previousAmount, setPreviousAmount] = useState<number>(0)
    const [error, setError] = useState<string>('')

    const handleChangeDate = (value : Value) => {
        setExpense ({
            ...expense,
            date: value
        })
    }

    useEffect(() => {
        if(state.editingId){
            const  editingExpense = state.expenses.filter(currentExpense => currentExpense.id === state.editingId)[0]
            setExpense(editingExpense)
            setPreviousAmount(editingExpense.amount)
        }
    }, [state.editingId])


    const handleChange = (e: React.ChangeEvent<HTMLInputElement> | 
        React.ChangeEvent<HTMLSelectElement>) => {
            const { name, value } = e.target;
            const isAmountField = ['amount'].includes(name);
            setExpense({
                ...expense,
                [name]: isAmountField ? Number(value) : value
            })
    }


    const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        //VALIDAR QUE TODOS LOS CAMPOS ESTEN LLENOS
        if (Object.values(expense).some(value => value === '' || value === 0)) {
            setError('Todos los campos son obligatorios');
            return
        } else {
            setError('')
        }
        //VALIDAR QUE EL GASTO NO EXCEDA EL PRESUPUESTO DISPONIBLE
        if((expense.amount - previousAmount) > availableBudget){
            setError('El gasto excede el presupuesto disponible')
            return
        }
        //ACTUALIZAR O AGREGAR  EL GASTO SEGUN CORRESPONDA
        if(state.editingId){
            dispatch({type: 'update-expense', payload: {expense: {id: state.editingId, ...expense}}})
        } else {
            dispatch({type: 'add-expense', payload: {expense}})
        }


        //REINICIAR EL STATE DEL FORMULARIO
        setExpense({
            expenseName: '',
            amount: 0,
            category: '',
            date: new Date()
        })
        setPreviousAmount(0)
    }
  return (
    <form className="space-y-5"
    onSubmit={handleSubmit}
    >
        <legend className="uppercase text-center font-black text-2xl
        border-b-4 py-2 border-blue-500
        ">
            {state.editingId ? 'Editar gasto' : 'Nuevo gasto'}
        </legend>

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <div className="flex flex-col gap-2">
            <label
            htmlFor="expenseName" 
            className="block text-gray-700 font-bold mb-2">Nombre del gasto</label>
            <input type="text" id="expenseName" placeholder="Añade el nombre del gasto"
            name="expenseName"
            className="w-full border border-gray-300 rounded-lg p-2 bg-slate-100"
            value={expense.expenseName}
            onChange={handleChange}
            />
        </div>

        <div className="flex flex-col gap-2">
            <label
            htmlFor="amount" 
            className="block text-gray-700 font-bold mb-2">Cantidad</label>
            <input type="number" id="amount" placeholder="Añade la cantidad del gasto"
            name="amount"
            className="w-full border border-gray-300 rounded-lg p-2 bg-slate-100"
            value={expense.amount}
            onChange={handleChange}
            />
        </div>


        <div className="flex flex-col gap-2">
            <label
            htmlFor="category" 
            className="block text-gray-700 font-bold mb-2">Categoria</label>
            <select id="category" name="category" 
            className="w-full border border-gray-300 rounded-lg p-2 bg-slate-100"
            value={expense.category}
            onChange={handleChange}
            >
                <option value="">-- Seleccione --</option>
                {categories.map(category => (
                    <option 
                    key={category.id} 
                    value={category.id}
                    >
                        {category.name}
                    </option>
                ))}
            </select>
        </div>

        <div className="flex flex-col gap-2">
            <label
            htmlFor="amount" 
            className="block text-gray-700 font-bold mb-2">Fecha del Gasto</label>
            <DatePicker 
            className="w-full border border-gray-300 rounded-lg p-2 bg-slate-100"
            value={expense.date as Date}
            onChange={handleChangeDate}
            />
        </div>


        <input type="submit"
        value={state.editingId ? "Actualizar gasto" : "Registrar gasto"}
        className="bg-blue-600 text-white cursor-pointer w-full p-2 uppercase font-bold
        rounded-lg"
        />

    </form>
  )
}
