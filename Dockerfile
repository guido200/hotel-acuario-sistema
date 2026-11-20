# Etapa 1: Compilación con Maven
FROM maven:3.9.6-eclipse-temurin-17 AS build
WORKDIR /app

# Copiamos la carpeta del backend al contenedor
COPY hotel-acuario-backend/pom.xml .
COPY hotel-acuario-backend/src ./src

# Compilamos el proyecto
RUN mvn clean package -DskipTests

# Etapa 2: Ejecución ligera con Java 17
FROM eclipse-temurin:17-jre-jammy
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
