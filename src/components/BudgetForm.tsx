import { useMemo, useState } from "react"
import { useBudget } from "../hooks/useBudget"

export default function BudgetForm() {
    const [budget, setBudget] = useState(0)
    const {dispatch} = useBudget()

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setBudget(+e.target.value)
    }


    //CADA VES QUE [budget] CAMBIA, SE EJECUTA LA FUNCION
    const isValid = useMemo(() => {
        return isNaN(budget) || budget <= 0
    }, [budget])

    const handeSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
        e.preventDefault()
        dispatch({type: 'set-budget', payload: {budget}})
    }



  return (
    <form className="space-y-5" onSubmit={handeSubmit}>
        <div className="flex flex-col space-y-5">
            <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                Definir Presupuesto
            </label>
            <input
        id="budget"
        type="number"
        className="w-full bg-white border-gray-200 p-2 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent rounded-lg"
        placeholder="Define tu presupuesto"
        name="budget"
        value={budget}
        onChange={handleChange}
        />
        </div>
        <input
        type="submit"
        value="Definir Presupuesto"
        className="bg-blue-600 hover:bg-blue-700 text-white w-full p-2 uppercase font-bold cursor-pointer disabled:opacity-20"
        disabled={isValid}
        />
    </form>
  )
}
