# ShipNow API

Este es el proyecto que comenzare a armar para el curso. ShipNow, una API REST pensada para una plataforma de logística (usuarios, pedidos, repartidores, etc), hecha con Node.js, Express y MongoDB.

La entrega del Módulo 1, la base: usuarios y productos organizados en capas, más la configuración de entorno. 

## Cómo correrlo en local

1. Instalar dependencias:
   ```
   npm install
   ```
2. Copiar `.env.example` a `.env` y completar con tus propios valores:
   ```
   PORT=8080
   MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/shipnow
   NODE_ENV=development
   ```
3. Levantar el servidor:
   ```
   npm start
   ```
4. Entrar a `http://localhost:8080` y debería devolver un JSON de bienvenida.

Si te olvidás de poner alguna variable (PORT, MONGODB_URI o NODE_ENV), la app no arranca y tira un error diciendo cuál falta. Lo hice así a propósito para no enterarme recién cuando falla la conexión a la base.

## Endpoints

- `/api/users` → GET, POST, GET/:id, PUT/:id, DELETE/:id
- `/api/products` → GET, POST, GET/:id, PUT/:id, DELETE/:id

## Cómo organicé las capas

Fui por la arquitectura que vimos en la unidad 1: Router → Controller → Service → Repository → Model.

- **Router**: solo define la ruta y dice qué controller se llama. Nada más.
- **Controller**: recibe el request y responde. No sabe nada de Mongoose, solo llama al service correspondiente.
- **Service**: acá está la lógica de negocio. Por ejemplo, decidir si un producto queda "available" o "out_of_stock" según el stock, o chequear que el rol que me mandan sea uno válido.
- **Repository**: es el único lugar que toca Mongoose directamente. Hace las queries y le aplica cosas como no devolver el password del usuario.
- **Model**: el schema nomás, sin lógica.

## Por qué separé así Service y Repository

Entonces dejé el repository "tonto" a propósito: solo sabe buscar y guardar en Mongo, como mucho con alguna proyección por defecto (nunca devuelve el password, por ejemplo). Todo lo que tiene que ver con reglas —tipo calcular el estado de un producto según el stock, validar que el rol exista, o no dejar crear dos usuarios con el mismo email— lo puse en el service.

La ventaja que le vi es que si en algún momento cambio la regla de "cuándo un producto está sin stock", solo toco el service y no tengo que ir a revisar las queries. Y si algún día quiero testear esa lógica, no necesito tener Mongo levantado para probarla.

## Configuración y constantes

- `src/config/env.config.js` carga las variables con dotenv y valida que estén las que necesito antes de levantar cualquier otra cosa.
- `src/constants/index.js` tiene los roles de usuario y los estados de producto como objetos congelados (`Object.freeze`), para no andar comparando strings sueltos como `"admin"` por todos lados.
