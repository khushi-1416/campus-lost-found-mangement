FROM httpd:2.4
COPY index.html /usr/local/apache2/htdocs/index.html
COPY style.css /usr/local/apache2/htdocs/style.css
COPY script.js /usr/local/apache2/htdocs/script.js
EXPOSE 80
