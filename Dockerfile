# syntax=docker/dockerfile:1
FROM nginx:alpine

# Supprime la config par défaut
RUN rm -f /etc/nginx/conf.d/default.conf

# Copie la configuration Nginx du conteneur
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copie les fichiers statiques du site
COPY index.html style.css script.js /usr/share/nginx/html/
COPY img /usr/share/nginx/html/img
COPY nouveau /usr/share/nginx/html/nouveau

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/health || exit 1