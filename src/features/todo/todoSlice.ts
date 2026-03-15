import { createSlice, nanoid } from "@reduxjs/toolkit";

// What is a slice - It is a collection of Redux logic for a single feature or portion of your application's state, typically defined together in a single file
// What is a reducer - It is a functionality which takes in current state and action and returns a new state.

const initialState = {
    todos: [{id: "1", text: "Hello world"}]
}

export const todoSlice = createSlice({
    name: "todo",
    initialState,
    reducers: {
        addTodo: (state, action)=>{
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action)=>{
            state.todos = state.todos.filter((todo) => todo.id !== action.payload )
        }
    }
})

export const {addTodo, removeTodo} = todoSlice.actions
export default todoSlice.reducer