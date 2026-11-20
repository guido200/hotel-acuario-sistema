-- Crear Tablas para PostgreSQL
CREATE TABLE IF NOT EXISTS usuarios (
    usuario_id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS tipos_habitacion (
    tipo_id SERIAL PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    descripcion VARCHAR(255),
    activo BOOLEAN DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS habitaciones (
    habitacion_id SERIAL PRIMARY KEY,
    numero VARCHAR(10) UNIQUE NOT NULL,
    tipo_id INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'Disponible',
    FOREIGN KEY (tipo_id) REFERENCES tipos_habitacion(tipo_id)
);

CREATE TABLE IF NOT EXISTS huespedes (
    huesped_id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    apellido VARCHAR(100) NOT NULL,
    dni VARCHAR(8) UNIQUE NOT NULL,
    celular VARCHAR(15)
);

CREATE TABLE IF NOT EXISTS reservas (
    reserva_id SERIAL PRIMARY KEY,
    huesped_id INT NOT NULL,
    habitacion_id INT NOT NULL,
    fecha_entrada TIMESTAMP NOT NULL,
    fecha_salida TIMESTAMP NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    estado VARCHAR(20) DEFAULT 'Confirmada',
    FOREIGN KEY (huesped_id) REFERENCES huespedes(huesped_id),
    FOREIGN KEY (habitacion_id) REFERENCES habitaciones(habitacion_id)
);

CREATE TABLE IF NOT EXISTS pagos (
    pago_id SERIAL PRIMARY KEY,
    reserva_id INT NOT NULL,
    monto DECIMAL(10,2) NOT NULL,
    metodo VARCHAR(20) NOT NULL,
    fecha_pago TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (reserva_id) REFERENCES reservas(reserva_id)
);

CREATE TABLE IF NOT EXISTS limpieza (
    limpieza_id SERIAL PRIMARY KEY,
    habitacion_id INT NOT NULL,
    estado VARCHAR(20) DEFAULT 'Pendiente',
    fecha_alerta TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (habitacion_id) REFERENCES habitaciones(habitacion_id)
);

-- Insertar Usuario Admin
INSERT INTO usuarios (nombre, apellido, username, password) VALUES 
('Admin', 'Sistema', 'admin', 'admin123') ON CONFLICT (username) DO NOTHING;
