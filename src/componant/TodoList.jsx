
import { useRef, useState } from 'react';

export default function TodoList(props) {
    return (
        <div className="container mt-5">
            <div className="card shadow-sm">
                <div className="card-header bg-black text-white d-flex justify-content-between align-items-center">
                    <h4 className="card-title mb-0">
                        <i className="bi bi-list-check me-2"></i>
                        Liste des Todos
                    </h4>
                    
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr>
                                    <th scope="col">ID</th>
                                    <th scope="col">Nom</th>
                                    <th scope="col">Tâche</th>
                                    <th scope="col">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {props.todos.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" className="text-center text-muted py-4">
                                            Aucune tâche disponible.
                                        </td>
                                    </tr>
                                ) : (
                                    props.todos.map((t) => (
                                        <tr key={t.id}>
                                            <td scope="row">{t.id}</td>
                                            <td>
                                                <h6 className="mb-1">{t.name}</h6>
                                            </td>
                                            <td>
                                                <p className="mb-0">{t.todo}</p>
                                            </td>
                                          
                                            <td>
                                                <button 
                                                    className="btn btn-sm btn-success me-1"  
                                                    onClick={() => props.handelUpdateAction(t.id, 'done')} 
                                                    disabled={t.action?.done}
                                                >
                                                    Terminer
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-primary me-1"  
                                                    onClick={() => props.handelUpdateAction(t.id, 'withing')} 
                                                    disabled={t.action?.withing}
                                                >
                                                    En cours
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-warning me-1"  
                                                    onClick={() => props.handelUpdateAction(t.id, 'cancel')} 
                                                    disabled={t.action?.cancel}
                                                >
                                                    Annuler
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-danger me-1" 
                                                    onClick={() => props.handelDeleteTodo(t.id)}
                                                >
                                                    Supprimer
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-info  " 
                                                    onClick={() => props.handelSpeack(t.id)}
                                                >
                                                    speack
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
              
            </div>
        </div>
    );
}