FROM python:3.13.5-alpine3.22
COPY page.html /site/index.html
CMD ["python3", "-m", "http.server", "8080", "-d", "/site"]
