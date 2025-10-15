import React, { useState, useEffect } from "react";
import {
  Container,
  Typography,
  Grid,
  Alert,
  CircularProgress,
  Box,
  Snackbar,
  Tabs,
  Tab,
  Paper,
} from "@mui/material";
import { UserEventsResponse } from "../types";
import { eventsApi } from "../api/events";
import { bookingsApi } from "../api/bookings";
import EventCard from "../components/EventCard";

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index }) => {
  return (
    <div role="tabpanel" hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

const MyEvents: React.FC = () => {
  const [tabValue, setTabValue] = useState(1); // Default to current events
  const [userEvents, setUserEvents] = useState<UserEventsResponse>({
    past: [],
    current: [],
    upcoming: [],
  });
  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    loadUserEvents();
  }, []);

  const loadUserEvents = async () => {
    try {
      setLoading(true);
      const data = await eventsApi.getUserEvents();
      setUserEvents(data);
      setError("");
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка загрузки мероприятий");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (eventId: number) => {
    try {
      setBookingLoading(true);
      await bookingsApi.cancelBooking(eventId);
      setSuccessMessage("Бронирование успешно отменено!");
      await loadUserEvents();
    } catch (err: any) {
      setError(err.response?.data?.error || "Ошибка отмены бронирования");
    } finally {
      setBookingLoading(false);
    }
  };

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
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

  const hasNoEvents =
    userEvents.past.length === 0 &&
    userEvents.current.length === 0 &&
    userEvents.upcoming.length === 0;

  return (
    <Container maxWidth="lg">
      <Typography variant="h3" component="h1" gutterBottom>
        Мои мероприятия
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {hasNoEvents ? (
        <Alert severity="info">
          У вас пока нет забронированных мероприятий
        </Alert>
      ) : (
        <Paper sx={{ mb: 3 }}>
          <Tabs value={tabValue} onChange={handleTabChange} centered>
            <Tab label={`Прошедшие (${userEvents.past.length})`} />
            <Tab label={`Текущие (${userEvents.current.length})`} />
            <Tab label={`Предстоящие (${userEvents.upcoming.length})`} />
          </Tabs>

          <TabPanel value={tabValue} index={0}>
            {userEvents.past.length === 0 ? (
              <Alert severity="info">Нет прошедших мероприятий</Alert>
            ) : (
              <Grid container spacing={3}>
                {userEvents.past.map((event) => (
                  <Grid item xs={12} sm={6} md={4} key={event.id}>
                    <EventCard
                      event={event}
                      onCancel={handleCancel}
                      isLoading={bookingLoading}
                      showBookingDate
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={1}>
            {userEvents.current.length === 0 ? (
              <Alert severity="info">Нет текущих мероприятий</Alert>
            ) : (
              <Grid container spacing={3}>
                {userEvents.current.map((event) => (
                  <Grid item xs={12} sm={6} md={4} key={event.id}>
                    <EventCard
                      event={event}
                      onCancel={handleCancel}
                      isLoading={bookingLoading}
                      showBookingDate
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </TabPanel>

          <TabPanel value={tabValue} index={2}>
            {userEvents.upcoming.length === 0 ? (
              <Alert severity="info">Нет предстоящих мероприятий</Alert>
            ) : (
              <Grid container spacing={3}>
                {userEvents.upcoming.map((event) => (
                  <Grid item xs={12} sm={6} md={4} key={event.id}>
                    <EventCard
                      event={event}
                      onCancel={handleCancel}
                      isLoading={bookingLoading}
                      showBookingDate
                    />
                  </Grid>
                ))}
              </Grid>
            )}
          </TabPanel>
        </Paper>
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

export default MyEvents;
