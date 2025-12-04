
import { eq, useLiveQuery } from '@tanstack/react-db'
import './App.css'
import { todoCollection } from './data'

function App() {
  const { data: incompleteTodos } = useLiveQuery((q) =>
    q.from({ todo: todoCollection })
     .where(({ todo }) => eq(todo.completed, false))
    //  .orderBy(({ todo }) => todo.createdAt, 'desc')
  )
  
  const addTodo = () => {
    todoCollection.insert({
      id: Math.random(),
      title: 'New todo',
      completed: false,
      // createdAt: new Date(),
    })
  }
  return (
    <div>
      <h1>Hello World</h1>
      <button onClick={addTodo}>Add Todo</button>
      <ul>
        {incompleteTodos?.map((todo) => (
          <li key={todo.id}>{todo.title}</li>
        ))}
      </ul>
      
    </div>
  )
}

export default App