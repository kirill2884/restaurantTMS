FROM node:20-alpine AS builder

WORKDIR /app

# 1. Сначала копируем только файлы, необходимые для установки зависимостей
COPY package*.json ./
COPY prisma ./prisma

# 2. Устанавливаем ВСЕ зависимости (включая devDependencies для сборки)
RUN npm ci

# 3. Генерируем Prisma клиент
RUN npx prisma generate

# 4. Копируем остальные файлы
COPY . .

# 5. Чистим кэш и собираем приложение
RUN npm run build

# ============ Production stage ============
FROM node:20-alpine AS production

WORKDIR /app

# 1. Копируем только production зависимости
COPY --from=builder /app/package*.json ./
RUN npm ci --only=production

# 2. Копируем необходимые файлы из builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/next.config.ts ./
COPY --from=builder /app/prisma ./prisma

# 3. Генерируем Prisma клиент для production
RUN npx prisma generate

# 4. Применяем миграции (лучше делать при запуске контейнера)
# RUN npx prisma migrate deploy

EXPOSE 3000

# 5. Используем отдельный entrypoint скрипт
COPY entrypoint.sh ./
RUN chmod +x ./entrypoint.sh

CMD ["./entrypoint.sh"]