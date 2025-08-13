#!/bin/sh

# Применяем миграции
npx prisma migrate deploy

# Запускаем приложение
exec npm start