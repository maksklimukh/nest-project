import React, { useState, useEffect } from 'react';
import { Navbar, Container, Nav, Spinner, Alert } from 'react-bootstrap';
import { Calendar as BigCalendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import EventModal from '../components/EventModal';
import './Calendar.css';

const localizer = momentLocalizer(moment);
moment.locale('uk');

const Calendar = () => {
  const [events, setEvents] = useState([]);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const { user, logout } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setError('');
      const response = await api.get('/events');
      const formattedEvents = response.data.map((event) => ({
        id: event.id,
        title: event.title,
        start: new Date(event.startDate),
        end: new Date(event.endDate),
        description: event.description,
      }));
      setEvents(formattedEvents);
    } catch (error) {
      console.error('Error fetching events:', error);
      setError('Помилка завантаження подій');
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSlot = ({ start, end }) => {
    setSelectedSlot({ start, end });
    setSelectedEvent(null);
    setShowModal(true);
  };

  const handleSelectEvent = (event) => {
    setSelectedEvent(event);
    setSelectedSlot(null);
    setShowModal(true);
  };

  const handleSaveEvent = async (eventData) => {
    try {
      if (selectedEvent) {
        await api.patch(`/events/${selectedEvent.id}`, eventData);
      } else {
        await api.post('/events', eventData);
      }
      await fetchEvents();
      setShowModal(false);
      setSelectedEvent(null);
      setSelectedSlot(null);
    } catch (error) {
      console.error('Error saving event:', error);
      setError('Помилка збереження події');
    }
  };

  const handleDeleteEvent = async () => {
    if (!selectedEvent) return;
    
    if (window.confirm('Ви впевнені, що хочете видалити цю подію?')) {
      try {
        await api.delete(`/events/${selectedEvent.id}`);
        await fetchEvents();
        setShowModal(false);
        setSelectedEvent(null);
      } catch (error) {
        console.error('Error deleting event:', error);
        setError('Помилка видалення події');
      }
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedEvent(null);
    setSelectedSlot(null);
  };

  return (
    <div className="calendar-page">
      <Navbar bg="primary" variant="dark" expand="lg" className="shadow-sm">
        <Container fluid>
          <Navbar.Brand className="fw-bold">
            <i className="bi bi-calendar-check me-2"></i>
            Календар подій
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="align-items-center">
              <Navbar.Text className="me-3 text-white">
                <i className="bi bi-person-circle me-2"></i>
                Вітаємо, <strong>{user?.name}</strong>!
              </Navbar.Text>
              <Nav.Link onClick={logout} className="text-white">
                <i className="bi bi-box-arrow-right me-2"></i>
                Вийти
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Container fluid className="calendar-container p-3">
        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')} className="mb-3">
            <i className="bi bi-exclamation-triangle me-2"></i>
            {error}
          </Alert>
        )}
        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '60vh' }}>
            <div className="text-center">
              <Spinner animation="border" variant="primary" className="mb-3" />
              <p className="text-muted">Завантаження подій...</p>
            </div>
          </div>
        ) : (
          <div className="calendar-wrapper shadow-sm">
            <BigCalendar
              localizer={localizer}
              events={events}
              startAccessor="start"
              endAccessor="end"
              style={{ height: 'calc(100vh - 200px)', minHeight: '600px' }}
              onSelectSlot={handleSelectSlot}
              onSelectEvent={handleSelectEvent}
              selectable
              defaultView="month"
              views={['month', 'week', 'day', 'agenda']}
              messages={{
                next: 'Наступний',
                previous: 'Попередній',
                today: 'Сьогодні',
                month: 'Місяць',
                week: 'Тиждень',
                day: 'День',
                agenda: 'Розклад',
              }}
            />
          </div>
        )}
      </Container>

      {showModal && (
        <EventModal
          event={selectedEvent}
          slot={selectedSlot}
          onSave={handleSaveEvent}
          onDelete={handleDeleteEvent}
          onClose={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Calendar;

