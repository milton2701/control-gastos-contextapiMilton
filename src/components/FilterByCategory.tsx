import { categories } from "../data/Categories";
import  { useBudget }  from "../hooks/useBudget";
export default function FilterByCategory() {


    const { dispatch } = useBudget()
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const categoryId = e.target.value
        dispatch({type: 'filter-by-category', payload: {categoryId}})
    }

  return (
    <div className="bg-white shadow-lg rounded-lg p-10">
        <form action="">
            <div className="flex flex-col md:flex-row md:items-center gap-5">
                <label htmlFor="category"> Filtrar Gastos </label>
                <select name="category" id="category"
                className="bg-slate-100 p-3 flex-2 rounded"
                onChange={handleChange}
                >
                    <option value=""> -- Todas las Categorias -- </option>
                    {categories.map(category => (
                        <option key={category.id} value={category.id}>
                            {category.name}
                        </option>
                    ))}
                </select>
            </div>
        </form>
    </div>
  )
}
