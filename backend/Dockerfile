FROM python:3.12-slim

WORKDIR /code

# Copy requirements first: Docker reuses this slow layer until the file changes.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]