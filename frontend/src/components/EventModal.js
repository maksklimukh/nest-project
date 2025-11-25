import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, ButtonGroup } from 'react-bootstrap';
import './EventModal.css';

const EventModal = ({ event, slot, onSave, onDelete, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    if (event) {
      setTitle(event.title || '');
      setDescription(event.description || '');
      setStartDate(new Date(event.start).toISOString().slice(0, 16));
      setEndDate(new Date(event.end).toISOString().slice(0, 16));
    } else if (slot) {
      setTitle('');
      setDescription('');
      setStartDate(new Date(slot.start).toISOString().slice(0, 16));
      setEndDate(new Date(slot.end).toISOString().slice(0, 16));
    }
  }, [event, slot]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      title,
      description,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
    });
  };

  return (
    <Modal show={true} onHide={onClose} centered size="lg">
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
          <i className={`bi ${event ? 'bi-pencil-square' : 'bi-plus-circle'} me-2`}></i>
          {event ? 'Редагувати подію' : 'Створити подію'}
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>
              <i className="bi bi-calendar-event me-2"></i>
              Назва події
            </Form.Label>
            <Form.Control
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Введіть назву події"
              size="lg"
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>
              <i className="bi bi-card-text me-2"></i>
              Опис
            </Form.Label>
            <Form.Control
              as="textarea"
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Введіть опис події (необов'язково)"
            />
          </Form.Group>

          <div className="row">
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>
                  <i className="bi bi-clock me-2"></i>
                  Початок
                </Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  required
                />
              </Form.Group>
            </div>
            <div className="col-md-6">
              <Form.Group className="mb-3">
                <Form.Label>
                  <i className="bi bi-clock-history me-2"></i>
                  Кінець
                </Form.Label>
                <Form.Control
                  type="datetime-local"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  required
                />
              </Form.Group>
            </div>
          </div>

          <div className="d-flex gap-2 justify-content-end">
            <Button variant="secondary" onClick={onClose}>
              <i className="bi bi-x-circle me-2"></i>
              Скасувати
            </Button>
            {event && (
              <Button variant="danger" onClick={onDelete}>
                <i className="bi bi-trash me-2"></i>
                Видалити
              </Button>
            )}
            <Button variant="primary" type="submit">
              <i className={`bi ${event ? 'bi-check-circle' : 'bi-plus-circle'} me-2`}></i>
              {event ? 'Зберегти зміни' : 'Створити подію'}
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default EventModal;

