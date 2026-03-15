import { useDispatch, useSelector } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

const Todos = () => {

    const todos = useSelector((state: { todos: { id: string; text: string }[] }) => state.todos)
    const dispatch = useDispatch()

    const handleDelete = (id: string) => {
        dispatch(removeTodo(id))
    }

    return (
        <div>
            <h2>Todos</h2>

            {todos.map((todo) => (
                <li key={todo.id}>
                    {todo.text}
                    <button onClick={() => handleDelete(todo.id)}>X</button>
                </li>
            ))}
        </div>
    )
}

export default Todos
