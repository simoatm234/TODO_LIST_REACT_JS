import React from 'react'

export default function TodoFooter({stats}) {
  return (
    <div>
       <div className="card-footer bg-light">
                    <div className="row text-center">
                        <div className="col-md-3 mb-2 mb-md-0">
                            <div className="fw-bold text-dark">Total</div>
                            <div className="h4 mb-0">{stats.total}</div>
                            <small className="text-muted">Tâches</small>
                        </div>
                        <div className="col-md-3 mb-2 mb-md-0">
                            <div className="fw-bold text-primary">En cours</div>
                            <div className="h4 mb-0">{stats.withing}</div>
                            <small className="text-muted">Within</small>
                        </div>
                        <div className="col-md-3 mb-2 mb-md-0">
                            <div className="fw-bold text-success">Terminées</div>
                            <div className="h4 mb-0">{stats.done}</div>
                            <small className="text-muted">Done</small>
                        </div>
                        <div className="col-md-3">
                            <div className="fw-bold text-warning">Annulées</div>
                            <div className="h4 mb-0">{stats.canceled}</div>
                            <small className="text-muted">Canceled</small>
                        </div>
                    </div>
                </div>
    </div>
  )
}
