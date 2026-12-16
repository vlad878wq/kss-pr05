# Практична №5 — helpdesk-api

Верезій Владислав, група 456-Д.

1. Відкрийте каталог kss-pr05 у VS Code.
2. У PowerShell:

```powershell
npm.cmd ci --no-audit --no-fund
npm.cmd run check
npm.cmd run start:dev
```

Очікуються 4 модульні тести та 14 e2e-тестів, а в журналі запуску: «Завантажено заявок: 6». Запуск у середовищі підготовки не підтверджено через відсутність npm-пакетів у кеші.

У другому терміналі можна перевірити:

```powershell
curl.exe http://localhost:3000/api/v1/health
curl.exe http://localhost:3000/api/v1/users
curl.exe http://localhost:3000/api/v1/users/3
curl.exe http://localhost:3000/api/v1/tickets
curl.exe http://localhost:3000/api/v1/tickets/1
```

## Публікація

Створити порожній репозиторій kss-pr05 у своєму профілі GitHub. Зупинити сервер Ctrl+C, потім:

```powershell
git init -b main
git add .
git commit -m "feat: complete practice05 NestJS application"
git remote add origin https://github.com/vlad878wq/kss-pr05.git
git push -u origin main
```

Зафіксувати скріншот успішного npm run check та репозиторію. Для експериментів DI використовувати тимчасові зміни й повертати їх до публікації.
