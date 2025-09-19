import React, {useReducer} from 'react'

const reducer = (state,action) => {
    switch(action.type) {
        case "increment":
            return {count: state.count + 1};
        case "decrement":
            return {count: state.count - 1};
        case "reset":
            return {count: 0};
        default:
            return state
    }
}

const initialState = {count: 0};


const Counter = () => {
    const [state,dispatch] = useReducer(reducer,initialState)
  return (
    <div className="max-w-sm mx-auto mt-20 p-6 rounded-lg shadow-md bg-white dark:bg-gray-800 text-center text-black dark:text-white">
      <h1 className="text-2xl font-bold mb-4">Counter: {state.count}</h1>
      <div className="flex justify-center gap-4">
        <button
          onClick={() => dispatch({ type: "increment" })}
          className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
        >
          Increment
        </button>
        <button
          onClick={() => dispatch({ type: "decrement" })}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Decrement
        </button>
        <button
          onClick={() => dispatch({ type: "reset" })}
          className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Counter