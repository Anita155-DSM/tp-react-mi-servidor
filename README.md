# TP React - Mi Servidor (Node + Express)

Este proyecto es un servidor backend simple hecho con Express.

## Requisitos

- Node.js 18 o superior (recomendado)
- npm

## Instalacion

1. Clonar el repositorio:
   git clone https://github.com/Anita155-DSM/tp-react-mi-servidor.git

2. Entrar en la carpeta del proyecto:
   cd tp-react-mi-servidor

3. Instalar dependencias:
   npm install

## Como correr el servidor

Desde la raiz del proyecto, ejecutar:

node index.js

Si todo esta bien, vas a ver en consola:

Servidor corriendo en http://localhost:3000

## URL base

http://localhost:3000/api/items

## Endpoints disponibles

1. Obtener todos los items
   - Metodo: GET
   - URL: /api/items

2. Obtener un item por id
   - Metodo: GET
   - URL: /api/items/:id

3. Crear un item
   - Metodo: POST
   - URL: /api/items
   - Body JSON:
     {
       "nombre": "Elemento nuevo"
     }

4. Actualizar un item
   - Metodo: PUT
   - URL: /api/items/:id
   - Body JSON:
     {
       "nombre": "Nombre actualizado"
     }

5. Eliminar un item
   - Metodo: DELETE
   - URL: /api/items/:id

## Ejemplos con curl

1. Listar items:
   curl http://localhost:3000/api/items

2. Crear item:
   curl -X POST http://localhost:3000/api/items -H "Content-Type: application/json" -d "{\"nombre\":\"Nuevo\"}"

3. Actualizar item (id 1):
   curl -X PUT http://localhost:3000/api/items/1 -H "Content-Type: application/json" -d "{\"nombre\":\"Editado\"}"

4. Eliminar item (id 1):
   curl -X DELETE http://localhost:3000/api/items/1

## Notas

- Los datos se guardan en memoria (array local en el controlador).
- Si reinicias el servidor, los cambios se pierden.
