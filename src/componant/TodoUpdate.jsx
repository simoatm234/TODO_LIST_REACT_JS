import React, { useRef } from 'react';
import { api } from '../App/ContextApi';

export default function TodoUpdate() {
  const { todo, updateTodo } = api();
  const nameInput = useRef();
  const todoInput = useRef();
const handelSubmit = (e) => {
  updateTodo(e, todo.id, {
    name: nameInput.current.value,
    todo: todoInput.current.value,
  });
};

  return (
    <div>
      <div className="card shadow-sm mb-4">
        <div className="card-header bg-black text-white">
          <h4 className="card-title mb-0">
            <i className="bi bi-plus-circle me-2"></i>
            update une tâche
          </h4>
        </div>
        <div className="card-body">
          <form
            onSubmit={handelSubmit}
          >
            <div className="mb-3">
              <label htmlFor="name" className="form-label fw-bold">
                Nom
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                placeholder="Entrez votre nom"
                ref={nameInput}
                defaultValue={todo.name}
              />
            </div>

            <div className="mb-3">
              <label htmlFor="todo" className="form-label fw-bold">
                Todo
              </label>
              <input
                type="text"
                className="form-control"
                id="todo"
                placeholder="Entrez votre tâche"
                ref={todoInput}
                defaultValue={todo.todo}
              />
            </div>

            <button type="submit" className="btn btn-dark w-100 shadow">
              update Todo
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
