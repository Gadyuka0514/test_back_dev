import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Alert,
  CircularProgress,
  Box,
  Snackbar,
} from "@mui/material";
import { Event } from "../types";
import { eventsApi } from "../api/events";
import { bookingsApi } from "../api/bookings";
import EventCard from "../components/EventCard";

const Events: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const data = await eventsApi.getAllEvents();
      setEvents(data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка загрузки мероприятий");
    } finally {
      setLoading(false);
    }
  };

  const handleBook = async (eventId: number) => {
    try {
      setBookingLoading(true);
      await bookingsApi.reserve({ event_id: eventId });
      setSuccessMessage("Бронирование успешно создано!");
      await loadEvents(); // Reload events to update booking status
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка бронирования");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleCancel = async (eventId: number) => {
    try {
      setBookingLoading(true);
      await bookingsApi.cancelBooking(eventId);
      setSuccessMessage("Бронирование успешно отменено!");
      await loadEvents(); // Reload events to update booking status
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка отмены бронирования");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        minHeight="60vh"
      >
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg">
      <Typography variant="h3" component="h1" gutterBottom>
        Все мероприятия
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {events.length === 0 ? (
        <Alert severity="info">Нет доступных мероприятий</Alert>
      ) : (
        <Grid container spacing={3}>
          {events.map((event) => (
            <Grid item xs={12} sm={6} md={4} key={event.id}>
              <EventCard
                event={event}
                onBook={handleBook}
                onCancel={handleCancel}
                isLoading={bookingLoading}
              />
            </Grid>
          ))}
        </Grid>
      )}

      <Snackbar
        open={!!successMessage}
        autoHideDuration={4000}
        onClose={() => setSuccessMessage("")}
        message={successMessage}
      />
    </Container>
  );
};

export default Events;
