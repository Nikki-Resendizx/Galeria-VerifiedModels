# Seguridad de Galería Verified Models

La contraseña anterior del panel estaba en el código público, codificada en
Base64, y debe considerarse expuesta. No la reutilices.

## Activación en orden

1. En el proyecto de Firebase `galeria-verifiedmodels`, abre
   **Authentication > Método de acceso** y habilita
   **Correo electrónico/contraseña**.
2. En **Authentication > Usuarios**, crea manualmente la cuenta
   administradora con un correo real y una contraseña nueva. Copia su UID.
3. Reemplaza `2xWKgZwbRGQ1tqVoukZ8U6myHM92` por ese UID en `admin.html`,
   `firestore.rules` y `functions/_lib/auth.js`.
4. Publica `firestore.rules` en Cloud Firestore. Si las reglas actuales
   permiten lectura y escritura públicas, ciérralas de inmediato aunque el
   panel quede temporalmente sin poder guardar.
5. Fusiona y despliega el sitio y las Cloudflare Functions.
6. Comprueba que la galería carga, que el panel acepta solo la cuenta
   administradora y que votar/comentar desde Telegram sigue avisando al canal.

## Modelo de permisos

- `modelos`: lectura pública; crear/borrar/editar solo para la administradora.
- Cliente público: solo puede subir un contador de votos de uno en uno.
- Comentarios: lectura pública y creación validada con límite de tamaño;
  borrar queda solo para la administradora.
- Registros de voto: se puede consultar uno para saber si ya se votó, pero no
  listar todos ni modificarlos o borrarlos sin ser administradora.
- `/api/voto` y `/api/comentario` verifican la firma `initData` de Telegram y
  derivan la identidad del usuario en el servidor.
- `/api/nueva_modelo` exige un token válido de Firebase Auth de la
  administradora.

La `apiKey` web de Firebase identifica el proyecto; no sustituye a estas
reglas ni debe tratarse como autorización.
