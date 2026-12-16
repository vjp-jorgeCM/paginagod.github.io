# Hydrotails — autenticación y administración

Este proyecto añade a la web Hydrotails un flujo de registro, inicio/cierre de sesión, perfil editable y panel de administración.

## Tecnologías
- HTML, CSS y JavaScript (módulos ES).
- Firebase Authentication: cuentas con correo y contraseña.
- Cloud Firestore: perfil y rol (`user` o `admin`).
- Firebase Cloud Functions + Admin SDK: listado y eliminación real de cuentas por administradores.

## Configuración necesaria
1. Crea un proyecto en https://console.firebase.google.com/.
2. Añade una aplicación web y copia la configuración Firebase.
3. En Authentication → Sign-in method, activa **Correo electrónico/contraseña**.
4. Crea la base de datos Cloud Firestore.
5. Sustituye los seis valores `TU_...` de `index.html` por los de la aplicación web Firebase.
6. Instala Firebase CLI y configura el proyecto:
   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore functions
   ```
   Selecciona JavaScript para Functions y Node.js 20 (o la versión que admita Firebase en tu proyecto). Copia `firestore.rules` y `functions/index.js` en el proyecto inicializado.
7. Desde la raíz del proyecto:
   ```bash
   cd functions
   npm install firebase-admin firebase-functions
   cd ..
   firebase deploy --only firestore:rules,functions
   ```
8. Publica `index.html` con Firebase Hosting (o un hosting HTTPS compatible):
   ```bash
   firebase init hosting
   firebase deploy --only hosting
   ```

## Crear el primer administrador
Por seguridad, el registro público siempre asigna el rol `user`. No hay selector de administrador en la web.
1. Registra tu propia cuenta desde la web.
2. En Firebase Console → Firestore Database → `users` → documento cuyo ID es el UID de tu cuenta.
3. Cambia el campo `role` de `user` a `admin` (cadena de texto).
4. Cierra sesión y vuelve a entrar. Aparecerá el panel de administración.

## Seguridad y alcance
- Los usuarios solo pueden leer y modificar su propio perfil; no pueden cambiar su rol.
- La lista y eliminación de cuentas se ejecutan en Cloud Functions y verifican el rol en Firestore.
- El administrador no puede eliminar su propia cuenta desde el panel.
- Protege también el acceso a la consola Firebase y no publiques credenciales de servicio.
- La configuración Firebase del cliente identifica el proyecto, pero no es una clave secreta. La seguridad depende de Authentication, reglas y funciones desplegadas.

## Prueba
- Crea una cuenta normal, cierra sesión y vuelve a entrar.
- Comprueba el saludo y modifica nombre/teléfono.
- Promociona una cuenta a `admin` desde Firestore.
- Entra como administrador, comprueba el listado y elimina una cuenta de prueba.
- Las funciones de administración no funcionarán hasta desplegar Cloud Functions y asignar el rol admin.

## Nota
No se han incluido capturas de una ejecución real ni se ha conectado a un proyecto Firebase concreto porque se necesita acceso/configuración del propietario. La página muestra un aviso hasta introducir la configuración real.
