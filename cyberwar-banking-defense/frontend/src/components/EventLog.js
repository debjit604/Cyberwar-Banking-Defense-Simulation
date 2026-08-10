import React, { useRef, useEffect } from 'react';
import './EventLog.css';

const EventLog = ({ events }) => {
    const logEndRef = useRef(null);

    useEffect(() => {
        logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [events]);

    const getEventIcon = (type) => {
        switch(type) {
            case 'success': return '✅';
            case 'danger': return '❌';
            case 'info': return 'ℹ️';
            default: return '📌';
        }
    };

    const getEventColor = (type) => {
        switch(type) {
            case 'success': return '#28a745';
            case 'danger': return '#dc3545';
            case 'info': return '#17a2b8';
            default: return '#8899bb';
        }
    };

    return (
        <div className="event-log card">
            <div className="card-title">📋 Event Log</div>
            <div className="log-container">
                {events.length === 0 ? (
                    <div className="empty-log">No events yet. Run a simulation to see attacks.</div>
                ) : (
                    events.map((event) => (
                        <div key={event.id} className="log-entry">
                            <span className="log-time">{event.timestamp}</span>
                            <span className="log-icon" style={{ color: getEventColor(event.type) }}>
                                {getEventIcon(event.type)}
                            </span>
                            <span className="log-message">{event.message}</span>
                        </div>
                    ))
                )}
                <div ref={logEndRef} />
            </div>
        </div>
    );
};

export default EventLog;