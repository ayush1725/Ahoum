# Use an official Python runtime as a parent image
FROM python:3.10-slim

# Set environment variables (prevents Python from writing pyc files / buffering stdout)
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Set work directory
WORKDIR /app

# Install system dependencies (needed for Postgres)
RUN apt-get update && apt-get install -y \
    gcc \
    libpq-dev \
    && rm -rf /var/lib/apt/lists/*

# Install python dependencies
COPY requirements.txt /app/
RUN pip install --upgrade pip
RUN pip install --no-cache-dir -r requirements.txt

# Copy project
COPY . /app/

# We will run the command via docker-compose, but this is a good default
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]