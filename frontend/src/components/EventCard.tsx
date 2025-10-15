import React from "react";
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
} from "@mui/material";
import {
  LocationOn,
  EventAvailable,
  People,
  CheckCircle,
} from "@mui/icons-material";
import { format } from "date-fns";
import { Event } from "../types";

interface EventCardProps {
  event: Event;
  onBook?: (eventId: number) => void;
  onCancel?: (eventId: number) => void;
  isLoading?: boolean;
  showBookingDate?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  onBook,
  onCancel,
  isLoading,
  showBookingDate,
}) => {
  const startDate = new Date(event.start_date);
  const endDate = new Date(event.end_date);
  const now = new Date();

  const isPast = endDate < now;
  const isCurrent = startDate <= now && endDate >= now;
  const isFull = event.available_seats === 0;

  const getStatusChip = () => {
    if (isPast) {
      return <Chip label="Завершено" color="default" size="small" />;
    }
    if (isCurrent) {
      return <Chip label="Идет сейчас" color="success" size="small" />;
    }
    return <Chip label="Предстоящее" color="primary" size="small" />;
  };

  return (
    <Card sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
          <Typography variant="h5" component="h2" gutterBottom>
            {event.name}
          </Typography>
          {getStatusChip()}
        </Box>

        {event.description && (
          <Typography variant="body2" color="text.secondary" paragraph>
            {event.description}
          </Typography>
        )}

        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <EventAvailable sx={{ mr: 1, color: "action.active" }} />
          <Typography variant="body2">
            {format(startDate, "dd.MM.yyyy")} - {format(endDate, "dd.MM.yyyy")}
          </Typography>
        </Box>

        {event.location && (
          <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
            <LocationOn sx={{ mr: 1, color: "action.active" }} />
            <Typography variant="body2">{event.location}</Typography>
          </Box>
        )}

        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <People sx={{ mr: 1, color: "action.active" }} />
          <Typography variant="body2">
            Доступно мест: {event.available_seats} из {event.total_seats}
          </Typography>
        </Box>

        {event.is_booked && (
          <Box sx={{ display: "flex", alignItems: "center", mt: 2 }}>
            <CheckCircle sx={{ mr: 1, color: "success.main" }} />
            <Typography variant="body2" color="success.main" fontWeight="bold">
              Вы записаны
            </Typography>
          </Box>
        )}

        {showBookingDate && event.booking_date && (
          <Typography
            variant="caption"
            color="text.secondary"
            display="block"
            sx={{ mt: 1 }}
          >
            Забронировано:{" "}
            {format(new Date(event.booking_date), "dd.MM.yyyy HH:mm")}
          </Typography>
        )}
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0 }}>
        {event.is_booked ? (
          <Button
            fullWidth
            variant="outlined"
            color="error"
            onClick={() => onCancel?.(event.id)}
            disabled={isLoading || isPast}
          >
            {isPast ? "Мероприятие завершено" : "Отменить бронирование"}
          </Button>
        ) : (
          <Button
            fullWidth
            variant="contained"
            onClick={() => onBook?.(event.id)}
            disabled={isLoading || isFull || isPast}
          >
            {isFull ? "Нет мест" : isPast ? "Завершено" : "Забронировать"}
          </Button>
        )}
      </CardActions>
    </Card>
  );
};

export default EventCard;
