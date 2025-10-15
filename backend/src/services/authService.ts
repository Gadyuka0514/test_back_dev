import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import pool from "../config/database";
import { jwtConfig } from "../config/jwt";
import { AppError } from "../middleware/errorHandler";
import { User, AuthRequest, RegisterRequest } from "../types";

export class AuthService {
  async register(
    data: RegisterRequest
  ): Promise<{ user: Omit<User, "password">; token: string }> {
    const { email, password, name } = data;

    // Check if user already exists
    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1",
      [email]
    );
    if (existingUser.rows.length > 0) {
      throw new AppError(400, "User with this email already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const userId = uuidv4();
    const result = await pool.query(
      "INSERT INTO users (id, email, password, name) VALUES ($1, $2, $3, $4) RETURNING id, email, name, created_at",
      [userId, email, hashedPassword, name]
    );

    const user = result.rows[0];

    // Generate token
    const token = jwt.sign({ userId: user.id }, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn,
    });

    return { user, token };
  }

  async login(
    data: AuthRequest
  ): Promise<{ user: Omit<User, "password">; token: string }> {
    const { email, password } = data;

    // Find user
    const result = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    if (result.rows.length === 0) {
      throw new AppError(401, "Invalid credentials");
    }

    const user = result.rows[0];

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new AppError(401, "Invalid credentials");
    }

    // Generate token
    const token = jwt.sign({ userId: user.id }, jwtConfig.secret, {
      expiresIn: jwtConfig.expiresIn,
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return { user: userWithoutPassword, token };
  }

  async getUserById(userId: string): Promise<Omit<User, "password">> {
    const result = await pool.query(
      "SELECT id, email, name, created_at FROM users WHERE id = $1",
      [userId]
    );

    if (result.rows.length === 0) {
      throw new AppError(404, "User not found");
    }

    return result.rows[0];
  }
}
