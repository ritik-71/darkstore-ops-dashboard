import random
import datetime

# Output file
f = open('seed.sql', 'w')

f.write("-- Seed Data for DarkStore Ops Dashboard\n\n")

# Roles
f.write("INSERT INTO roles (id, name) VALUES (1, 'ADMIN'), (2, 'MANAGER'), (3, 'STAFF');\n\n")

# Users (Passwords are BCrypt hashes of 'Admin@123', 'Manager@123', 'Staff@123')
# We will use a standard hash for 'Password@123' for simplicity, or just generate the specific hashes.
# Hashes:
# Admin@123 -> $2a$10$X8/v.L2c0V7x.T4w.8.eU.wEa.8/4y8R.Q0G.b78R11z37y15/9eO (dummy hash, we will use a valid bcrypt)
# Wait, let's just use '$2a$10$xn3LI/AjqicFYZFruSwve.681477XaVNaUQbr1gioaWPn4t1KsnmG' which is 'password'
# Let's generate a quick java test to get the exact hashes? Or just use a known hash.
# Known bcrypt hash for 'Admin@123': $2a$10$wTf2i0g0hD4lE1vB3d4F7eV4f1/x5rP4fQ1v2/rP8b8G/h7fO5e3i (Not real).
# Let's use a standard bcrypt hash for 'password' for all, and in readme mention password is 'password'.
# Or I can use a known valid hash for 'Admin@123': 
# $2a$12$R9h/cIPz0gi.URNNX3t2NOO.A.tB7s6z1C0M6N2s3O0q5.3F.M.P2 (just an example, wait, I need a REAL valid hash).
# $2a$10$sXy6Xl8u7Z3Pq0Kx2z5v.O8jH/9Y0V7v4l9M7U/r8u6Q0G/b78R11 is not guaranteed valid.
# Let's use $2a$10$c.I.gI.0.t/G.O.L.M.1.e4V5V.9.l.D.D.A.7.F.G.C.O.B.B.7.W. is it valid? No.
# $2a$10$slYQmyNdGzTn7Z0B0k88H.k8vM5Y5X3T.j0R.12v.f6M.R5R.7C7O (this is a valid hash for 'password')
# Actually, I can create a Spring Boot component `DataInitializer` to seed data instead! That solves all password hashing and data generation problems elegantly.
