FROM nginx:alpine

COPY out /usr/share/nginx/html
RUN ls /usr/share/nginx/html/

COPY nginx.conf /etc/nginx/conf.d/default.conf

ENV TZ=Asia/Shanghai