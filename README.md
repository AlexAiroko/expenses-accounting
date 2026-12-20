### Запуск проекта

#### Backend
1. Создание виртуального окружения
    - Перейдите в директорию backend
    - Создайте и активируйте виртуальное окружение:
    ```powershell
    python -m venv venv
    ```
    Windows:
    ```powershell
    venv\Scripts\activate
    ```
    - Установите зависимости:
    ```powershell
    pip install -r requirements.txt
    ```
2. Настройка окружения
    - Делаем копию .env.example  
    - Если у вас пользователь postgres с паролем postgres, портом 5432 и созданной таблицей expense_tracker, то можно просто переименовать файл в .env
    - Запуск:
3. Примените миграции, убедившись, что PostgreSQL запущен:
    ```powershell
    alembic upgrade head
    ```
4. Запустите сервер:
    ```powershell
    uvicorn app.main:app --reload
    ```

#### Frontend
1. Перейдите в директорию frontend
2. Установите зависимости:
    ```powershell
    npm install
    ```
3. Запустите приложение:
    ```powershell
    npm run dev
    ```

После запуска откройте адрес, указанный Vite в терминале (обычно http://localhost:5173).
