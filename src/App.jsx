import TodoForm from './componant/TodoForm';
import TodoList from './componant/TodoList';
import Todos from './data/data.json';
import TodoFooter from './componant/TodoFooter';
import { useState } from 'react';
import { api } from './App/ContextApi';
import NavBar from './componant/NavBar';

export default function App() {
  const {
    todos,
    handelAddTodo,
    handelDeleteTodo,
    handelUpdateAction,
    handelSpeack,
  } = api();

  const stats = {
    total: todos.length,
    withing: todos.filter((t) => t.action?.withing).length,
    done: todos.filter((t) => t.action?.done).length,
    canceled: todos.filter((t) => t.action?.cancel).length,
  };

  return (
    <>
      <NavBar />
      <div className="container mt-5">
        <TodoForm />
        <TodoList />
        <TodoFooter stats={stats} />
      </div>
    </>
  );
}
