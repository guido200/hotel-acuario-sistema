CREATE DATABASE HotelAcuarioSW;
GO
USE HotelAcuarioSW;
GO
CREATE TABLE Usuarios (
    usuario_id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
CREATE TABLE TiposHabitacion (
    tipo_id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    descripcion VARCHAR(255),
    activo BIT DEFAULT 1
);
CREATE TABLE Habitaciones (
    habitacion_id INT IDENTITY(1,1) PRIMARY KEY,
    numero VARCHAR(10) UNIQUE NOT NULL,
    tipo_id INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'Disponible',
    FOREIGN KEY (tipo_id) REFERENCES TiposHabitacion(tipo_id)
);
CREATE TABLE Huespedes (
    huesped_id INT IDENTITY(1,1) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    dni VARCHAR(8) UNIQUE NOT NULL,
    celular VARCHAR(15)
);
CREATE TABLE Reservas (
    reserva_id INT IDENTITY(1,1) PRIMARY KEY,
    huesped_id INT NOT NULL,
    habitacion_id INT NOT NULL,
    fecha_entrada DATETIME NOT NULL,
    fecha_salida DATETIME NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'Confirmada',
    FOREIGN KEY (huesped_id) REFERENCES Huespedes(huesped_id),
    FOREIGN KEY (habitacion_id) REFERENCES Habitaciones(habitacion_id)
);
CREATE TABLE Pagos (
    pago_id INT IDENTITY(1,1) PRIMARY KEY,
    reserva_id INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL,
    metodo VARCHAR(20) NOT NULL,
    fecha_pago DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (reserva_id) REFERENCES Reservas(reserva_id)
);
CREATE TABLE Limpieza (
    limpieza_id INT IDENTITY(1,1) PRIMARY KEY,
    habitacion_id INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'Pendiente',
    fecha_alerta DATETIME DEFAULT GETDATE(),
    FOREIGN KEY (habitacion_id) REFERENCES Habitaciones(habitacion_id)
);
GO
INSERT INTO Usuarios (nombre, apellido, username, password) VALUES ('Admin', 'Sistema', 'admin', 'admin123');
INSERT INTO TiposHabitacion (nombre, precio, descripcion) VALUES ('Individual', 80.00, 'Habitación simple'), ('Matrimonial', 120.00, 'Habitación con cama de 2 plazas'), ('Dúplex', 200.00, 'Habitación de dos pisos'), ('Presidencial', 350.00, 'Suite de lujo');
INSERT INTO Habitaciones (numero, tipo_id) VALUES ('101', 1), ('102', 1), ('103', 2), ('104', 2), ('105', 2), ('201', 3), ('202', 3), ('203', 4), ('204', 4), ('205', 4);
GO
