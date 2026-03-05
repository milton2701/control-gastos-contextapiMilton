import AmountDisplay from "./AmountDisplay";
import { useBudget } from "../hooks/useBudget";
import { CircularProgressbar, buildStyles} from 'react-circular-progressbar'
import 'react-circular-progressbar/dist/styles.css'

export default function BudgetTracker() {
  const {state, totalExpenses, availableBudget, dispatch} = useBudget()

  const percentage = +((totalExpenses / state.budget) * 100).toFixed(2)

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
      <div className="flex justify-center">
        <CircularProgressbar 
          text={`${percentage}% Gastado`}
          value={percentage}
          styles={buildStyles({
            pathColor: percentage === 100 ? '#FF0000' : '#EB6CB5',
            trailColor: '#C9C5C5',
            textSize: '8px',
            textColor: percentage === 100 ? '#FF0000' : '#EB6CB5'
          })}
          
      
        
        />
      </div>
      <div className="flex flex-col justify-center gap-8 items-center">
        <button
        type="button"
        className="bg-pink-600 w-full text-white px-6 py-2 rounded-lg hover:bg-pink-700 
        transition-colors cursor-pointer uppercase font-bold"
        onClick={() => dispatch({ type: 'reset-app' })}
        >
          Resetear App
        </button>
        <AmountDisplay
          label="Presupuesto"
          amount={state.budget}
        />
        <AmountDisplay
          label="Disponible"
          amount={availableBudget}
        />
        <AmountDisplay
          label="Gastado"
          amount={totalExpenses}
        />
      </div>
    </div>
  )
}
