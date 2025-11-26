import TodoForm from './componant/TodoForm';
import TodoList from './componant/TodoList';
import Todos from './data/data.json';
import TodoFooter from './componant/TodoFooter';
import { useState } from 'react';
import { api } from './App/ContextApi';
import NavBar from './componant/NavBar';
import TodoUpdate from './componant/TodoUpdate';

export default function App() {
  const { showForm } = api();

  return (
    <>
      <NavBar />
          <div className="container mt-5">
              {showForm ? <TodoUpdate /> :  <TodoForm />}
             
              
              <TodoList />
              
        <TodoFooter />
      </div>
    </>
  );
}
