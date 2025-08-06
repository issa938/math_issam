#!/usr/bin/env bash
# Exit on error
set -o errexit

# Install dependencies
pip install -r requirements.txt

# Run database migrations (if any)
# python manage.py migrate

# Start the Gunicorn server
gunicorn --bind 0.0.0.0:$PORT src.main:app

