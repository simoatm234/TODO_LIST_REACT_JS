import { createContext, useContext, useState } from 'react';
import Todos from '../data/data.json';
export const Api = createContext();

export function ApiProvider({ children }) {
  const [todos, setTodos] = useState(Todos.todos || []);
  const [showForm, SetShowForm] = useState(false);
  const [todo, setTodo] = useState({});
  const stats = {
    total: todos.length,
    withing: todos.filter((t) => t.action?.withing).length,
    done: todos.filter((t) => t.action?.done).length,
    canceled: todos.filter((t) => t.action?.cancel).length,
  };
  console.log('todos', todos);
  const handelAddTodo = (e, nameInput, todoInput) => {
    e.preventDefault();
    console.log(nameInput);
    const name = nameInput.current.value;
    const todoText = todoInput.current.value;

    if (name === '' || todoText === '') {
      setError('Tous les champs sont obligatoires');
    } else if (name.length < 3) {
      setError('Le nom doit contenir au moins 3 caractères');
    } else {
      const newId =
        todos.length > 0 ? Math.max(...todos.map((t) => t.id)) + 1 : 1;

      setTodos([
        ...todos,
        {
          id: newId,
          name,
          todo: todoText,
          action: {
            done: false,
            withing: true,
            cancel: false,
          },
        },
      ]);

      nameInput.current.value = '';
      todoInput.current.value = '';
      setError(null);
    }
  };
  const handelDeleteTodo = (id) => {
    const newTodos = todos.filter((t) => t.id !== id);
    setTodos(newTodos);
  };
const updateTodo = (e, id, data) => {
  e.preventDefault();
  setTodos(
    todos.map((t) =>
      t.id === id ? { ...t, name: data.name, todo: data.todo } : t
    )
  );
};

  const findTodo = (id) => {
    const selectedTodo = todos.find((t) => t.id === id);
    setTodo(selectedTodo);
  };

  const handelUpdateAction = (id, actionType) => {
    setTodos(
      todos.map((t) => {
        if (t.id === id) {
          return {
            ...t,
            action: {
              done: actionType === 'done',
              withing: actionType === 'withing',
              cancel: actionType === 'cancel',
            },
          };
        }
        return t;
      })
    );
  };
  const handelSpeack = (id) => {
    const todoItem = todos.find((t) => t.id === id);
    if (todoItem) {
      const go = new SpeechSynthesisUtterance(todoItem.todo);
      go.lang = 'fr-FR';
      speechSynthesis.speak(go);
    }
  };

  return (
    <Api.Provider
      value={{
        todos,
        handelAddTodo,
        handelDeleteTodo,
        handelSpeack,
        handelUpdateAction,
        stats,
        SetShowForm,
        showForm,
        todo,
        findTodo,
        updateTodo,
      }}
    >
      {children}
    </Api.Provider>
  );
}
export const api = () => useContext(Api);
