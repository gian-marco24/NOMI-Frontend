
# 🛒 Proyecto: Plataforma de Pedidos en Tiempo Real

Este proyecto es una aplicación web completa desarrollada con **React (TypeScript)** y **Node.js (TypeScript)** que permite gestionar pedidos en tiempo real entre clientes y locales comerciantes.  
El sistema incluye autenticación, historial de pedidos, pasarela de pagos, administración de productos y actualización instantánea del estado del pedido.

---

## 🚀 Tecnologías Principales

### **Frontend**
- React + TypeScript  
- Axios  
- React Router DOM  
- React Hook Form + Zod  
- React Dropzone  
- React Toastify  
- React Datepicker  
- React ChartJS 2 + Chart.js  

### **Backend**
- Node.js + TypeScript  
- Express  
- Multer  
- Crypto  
- Nodemailer  
- ExcelJS  
- Cloudinary  
- Express-rate-limit  
- Stripe  
- Coinbase Commerce  
- Dotenv  

### **Servicios**
- Firebase Firestore (Base de Datos)  
- Firebase Authentication  

---

## 🧱 Arquitectura del Proyecto

### **Frontend – Screaming Architecture**
```bash
src/
├─ app/
├─ features/
│ ├─ auth/
│ ├─ products/
│ ├─ orders/
│ ├─ payments/
│ └─ users/
├─ shared/
└─ main.tsx
```


### **Backend – Hexagonal Architecture**
```bash
src/
├─ modules/
│ ├─ users/
│ │ ├─ domain/
│ │ ├─ application/
│ │ ├─ infrastructure/
│ │ └─ interfaces/
│ ├─ products/
│ ├─ orders/
│ └─ payments/
├─ shared/
└─ server.ts
```

---

## 📌 Principales Funcionalidades

- Registro e inicio de sesión con **Firebase Auth**  
- Gestión de productos (crear, editar, eliminar, imágenes con Cloudinary)  
- Creación de pedidos por parte de clientes  
- Seguimiento en tiempo real del estado del pedido  
- Panel administrativo con métricas y estadísticas  
- Sistema de notificaciones  
- Pagos con Stripe y/o Coinbase  
- Reportes exportables en Excel  

---

## 🌐 Endpoints (Backend)

### **Auth**
- `POST /auth/register` — Crea un nuevo usuario  
- `POST /auth/login` — Inicia sesión  
- `POST /auth/refresh` — Renueva token  
- `POST /auth/logout` — Cierra sesión  

### **Usuarios**
- `GET /users/me` — Retorna el usuario autenticado  
- `PUT /users/update` — Actualiza datos  
- `POST /users/avatar` — Sube imagen de perfil  

### **Productos**
- `GET /products` — Lista productos  
- `POST /products` — Crea producto  
- `PUT /products/:id` — Edita producto  
- `DELETE /products/:id` — Elimina producto  

### **Pedidos**
- `POST /orders` — Crear pedido  
- `GET /orders/user/:id` — Pedidos del usuario  
- `PUT /orders/:id/status` — Actualizar estado  
- `GET /orders/admin` — Pedidos para empleados  

### **Pagos**
- `POST /payments/stripe/create-session`  
- `POST /payments/coinbase/create-charge`  

### **Reportes**
- `GET /reports/orders/excel` — Exporta pedidos a Excel  

---

## 🗺️ Rutas del Frontend (React Router)

### **Públicas**
- `/` — Landing  
- `/login`  
- `/register`  

### **Clientes**
- `/products`  
- `/cart`  
- `/checkout`  
- `/orders`  
- `/orders/:id`  

### **Administración**
- `/admin`  
- `/admin/orders`  
- `/admin/products`  
- `/admin/stats`  

---

## 🗂️ Diagrama de Entidades (Firestore)
```bash
users
└─ {uid}
	 name
	 email
	 role
	 photoURL
	 createdAt

products
└─ {productId}
	 name
	 description
	 price
	 imageUrl
	 stock
	 category
	 createdAt

orders
└─ {orderId}
	 userId
	 items: [{ productId, quantity, price }]
	 total
	 status
	 paymentStatus
	 createdAt
	 updatedAt
  
payments
└─ {paymentId}
	 orderId
	 userId
	 provider
	 amount
	 status
	 createdAt
  
notifications
└─ {notificationId}
	 userId
	 message
	 read
	 createdAt
```

---

## 
# 🛠️ 8. Orden de Desarrollo Recomendado

### 1️⃣ **Autenticación (Frontend + Backend + Firebase)**

-   Registro
    
-   Login
    
-   Context global
    
-   Persistencia
    

### 2️⃣ **Módulo de Productos**

-   CRUD admin
    
-   Listado público
    
-   Subida de imágenes (Cloudinary)
    

### 3️⃣ **Carrito y Órdenes**

-   Carrito local + sincronizado
    
-   Crear orden
    
-   Panel de pedidos para empleados
    
-   Estado en tiempo real
    

### 4️⃣ **Pagos Online**

-   Stripe / Coinbase
    
-   Webhooks
    
-   Validación de orden pagada
    

### 5️⃣ **Notificaciones y Métricas**

-   Firestore listeners
    
-   Panel admin con gráficos

---

## 📄 Licencia
Este proyecto es de uso académico y personal.

---