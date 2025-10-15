import pool from "../config/database";
import bcrypt from "bcryptjs";
import { v4 as uuidv4 } from "uuid";

async function seedDatabase(): Promise<void> {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    console.log("Seeding database...");

    // Create test users
    const hashedPassword = await bcrypt.hash("password123", 10);
    const users = [
      {
        id: uuidv4(),
        email: "user1@example.com",
        password: hashedPassword,
        name: "Иван Иванов",
      },
      {
        id: uuidv4(),
        email: "user2@example.com",
        password: hashedPassword,
        name: "Петр Петров",
      },
      {
        id: uuidv4(),
        email: "user3@example.com",
        password: hashedPassword,
        name: "Мария Сидорова",
      },
    ];

    for (const user of users) {
      await client.query(
        "INSERT INTO users (id, email, password, name) VALUES ($1, $2, $3, $4)",
        [user.id, user.email, user.password, user.name]
      );
    }
    console.log("Users seeded successfully!");

    // Create events
    const now = new Date();
    const events = [
      {
        name: "Конференция по JavaScript",
        total_seats: 100,
        start_date: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000), // +7 days
        end_date: new Date(now.getTime() + 8 * 24 * 60 * 60 * 1000), // +8 days
        description: "Крупнейшая конференция по JavaScript в регионе",
        location: "Москва, ул. Тверская, д. 1",
      },
      {
        name: "Мастер-класс по TypeScript",
        total_seats: 50,
        start_date: new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000), // +14 days
        end_date: new Date(
          now.getTime() + 14 * 24 * 60 * 60 * 1000 + 4 * 60 * 60 * 1000
        ), // +14 days + 4 hours
        description:
          "Практический мастер-класс по TypeScript для разработчиков",
        location: "Санкт-Петербург, Невский проспект, д. 28",
      },
      {
        name: "Хакатон: Создание стартапа за 48 часов",
        total_seats: 80,
        start_date: new Date(now.getTime() + 21 * 24 * 60 * 60 * 1000), // +21 days
        end_date: new Date(now.getTime() + 23 * 24 * 60 * 60 * 1000), // +23 days
        description: "Интенсивный хакатон для создания MVP стартапа",
        location: "Казань, ул. Баумана, д. 58",
      },
      {
        name: "Веб-разработка: Лучшие практики",
        total_seats: 120,
        start_date: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000), // +30 days
        end_date: new Date(now.getTime() + 31 * 24 * 60 * 60 * 1000), // +31 days
        description: "Семинар о лучших практиках современной веб-разработки",
        location: "Новосибирск, Красный проспект, д. 100",
      },
      {
        name: "React и современный фронтенд",
        total_seats: 60,
        start_date: new Date(now.getTime() + 45 * 24 * 60 * 60 * 1000), // +45 days
        end_date: new Date(
          now.getTime() + 45 * 24 * 60 * 60 * 1000 + 6 * 60 * 60 * 1000
        ), // +45 days + 6 hours
        description:
          "Воркшоп по React и современным инструментам фронтенд-разработки",
        location: "Екатеринбург, пр. Ленина, д. 50",
      },
      {
        name: "База данных PostgreSQL: От новичка до профи",
        total_seats: 40,
        start_date: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000), // -7 days (past event)
        end_date: new Date(now.getTime() - 6 * 24 * 60 * 60 * 1000), // -6 days
        description: "Курс по работе с PostgreSQL",
        location: "Москва, ул. Маросейка, д. 2/15",
      },
    ];

    const eventIds = [];
    for (const event of events) {
      const result = await client.query(
        "INSERT INTO events (name, total_seats, start_date, end_date, description, location) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id",
        [
          event.name,
          event.total_seats,
          event.start_date,
          event.end_date,
          event.description,
          event.location,
        ]
      );
      eventIds.push(result.rows[0].id);
    }
    console.log("Events seeded successfully!");

    // Create some bookings
    const bookings = [
      { event_id: eventIds[0], user_id: users[0].id },
      { event_id: eventIds[0], user_id: users[1].id },
      { event_id: eventIds[1], user_id: users[0].id },
      { event_id: eventIds[2], user_id: users[2].id },
      { event_id: eventIds[5], user_id: users[0].id }, // Past event booking
    ];

    for (const booking of bookings) {
      await client.query(
        "INSERT INTO bookings (event_id, user_id) VALUES ($1, $2)",
        [booking.event_id, booking.user_id]
      );
    }
    console.log("Bookings seeded successfully!");

    await client.query("COMMIT");
    console.log("Database seeding completed successfully!");
    console.log("\nTest user credentials:");
    console.log("Email: user1@example.com, Password: password123");
    console.log("Email: user2@example.com, Password: password123");
    console.log("Email: user3@example.com, Password: password123");

    process.exit(0);
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Seeding error:", error);
    process.exit(1);
  } finally {
    client.release();
  }
}

seedDatabase();
