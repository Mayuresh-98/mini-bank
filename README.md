# 💰 Mini Bank Application (Angular + Playwright)

A simple **Mini Bank web application** built with **Angular 18**, featuring login authentication, an account dashboard, and deposit/withdraw operations. The project also includes **automated end-to-end testing** using **Playwright** to simulate user interactions and verify UI functionality.

---

## 🚀 Features

### 🖥️ Frontend (Angular)

* PIN-based **Login Authentication**
* **Dashboard** to display current balance
* **Operations page** for deposit and withdraw functionality
* **Navigation Guard** to prevent access without login
* **Fully responsive** and user-friendly UI

### 🤖 Testing (Playwright)

* End-to-End automation tests for:

  * Valid and invalid login
  * Dashboard navigation
  * Deposit and Withdraw operations
  * Logout functionality
* Generates **HTML reports** and **screenshots** of tests
* Runs in both **headless** and **headed** modes

---

## 🧩 Tech Stack

| Layer             | Technology                        |
| ----------------- | --------------------------------- |
| Frontend          | Angular 18, TypeScript, HTML, CSS |
| Testing Framework | Playwright                        |
| Node Version      | 18+                               |
| Package Manager   | npm                               |

---

## 📂 Project Structure

```
src/
├── app/
│   ├── login/
│   ├── dashboard/
│   ├── operations/
│   ├── services/
│   ├── app.component.ts
│   ├── app.routes.ts
│   └── app.config.ts

e2e/
├── tests/
│   ├── login.spec.ts
│   ├── bank-flow.spec.ts
├── playwright.config.ts
├── package.json
└── test-results/
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/mayuresh-98/mini-bank.git
cd mini-bank
```

### 2️⃣ Install Angular dependencies

```bash
npm install
```

### 3️⃣ Run the Angular app

```bash
ng serve
```

The app will run at [http://localhost:4200/](http://localhost:4200/)

---

## 🧪 Run Playwright Tests

### 1️⃣ Navigate to the e2e directory

```bash
cd e2e
```

### 2️⃣ Install Playwright

```bash
npm install
npx playwright install
```

### 3️⃣ Run all tests (headed mode for presentation)

```bash
npx playwright test --headed
```

### 4️⃣ View HTML test report

```bash
npx playwright show-report
```

---

## 📄 About

Mini Bank Application is a simple banking simulation for educational purposes. It demonstrates **Angular frontend development** and **automated testing** using Playwright.
