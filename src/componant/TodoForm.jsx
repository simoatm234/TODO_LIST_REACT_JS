import React, { useRef } from 'react'
import { api } from '../App/ContextApi';

export default function TodoForm() {
    const { handelAddTodo, } = api();
    
    const nameInput = useRef();
    const todoInput = useRef();
  return (
    <div>
        

            <div className="card shadow-sm mb-4">
                <div className="card-header bg-black text-white">
                    <h4 className="card-title mb-0">
                        <i className="bi bi-plus-circle me-2"></i>
                        Ajouter une nouvelle tâche
                    </h4>
                </div>
                <div className="card-body">
                    <form onSubmit={(e) => {handelAddTodo(e, nameInput, todoInput)}}>
                        <div className="mb-3">
                            <label htmlFor="name" className="form-label fw-bold">Nom</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                id="name"
                                name='name'
                                placeholder="Entrez votre nom"
                               
                                ref={nameInput}
                            />
                        </div>
                        
                        <div className="mb-3">
                            <label htmlFor="todo" className="form-label fw-bold">Todo</label>
                            <input 
                                type="text" 
                                className="form-control" 
                                id="todo"
                                placeholder="Entrez votre tâche"
                                ref={todoInput}
                            />
                        </div>
                        
                        <button type="submit" className="btn btn-dark w-100 shadow">
                            Ajouter Todo
                        </button>
                    </form>
                </div>
            </div>
      
    </div>
  )
}
