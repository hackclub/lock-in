FROM dhi.io/bun:1 AS build
WORKDIR /site
COPY site/ .

FROM dhi.io/nginx:1
COPY --from=build /site /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 8080
