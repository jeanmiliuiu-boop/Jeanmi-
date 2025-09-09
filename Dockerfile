
FROM artifactrepo.server.ha.org.hk:55743/int_docker_dev/projects/appsvc/nginx-120:1.20.1-5.1638356804

# Comment out the existing listen directive
COPY nginx.conf /etc/nginx/nginx.conf

COPY build /usr/share/nginx/html

RUN mkdir -p /data

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
