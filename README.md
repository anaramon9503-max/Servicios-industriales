# Tarjeta Digital de César

Proyecto de tarjeta digital para **Servicios Industriales | César**.

## Archivos

- `index.html` — contenido principal
- `styles.css` — diseño
- `script.js` — WhatsApp, teléfono, ubicación y Facebook
- `README.md` — instrucciones

## Configurar los datos

Abre `script.js` y cambia únicamente los valores dentro de:

```js
const CONFIG = {
  whatsapp: "5210000000000",
  telefono: "+520000000000",
  ubicacion: "https://maps.google.com",
  facebook: "https://facebook.com"
};
```

### WhatsApp

En `whatsapp` coloca el número con código de país y sin espacios.

Ejemplo para México:

```js
whatsapp: "5216561234567"
```

## Subir a GitHub Pages

1. Crea un repositorio nuevo en GitHub.
2. Sube todos los archivos de este proyecto.
3. Entra a **Settings**.
4. Abre **Pages**.
5. En **Build and deployment**, selecciona **Deploy from a branch**.
6. Selecciona la rama `main` y la carpeta `/ (root)`.
7. Guarda.

GitHub generará la dirección pública de la tarjeta.

## Servicios incluidos

### Industrial / Media tensión
- Cambio de transformadores
- Pruebas a transformadores
- Termografías
- Revisión de puesta a tierra
- Conos de alivio
- Subestaciones eléctricas

### Residencial
- Cambio de bases de medidores
- Centros de carga
- Acometidas
- Instalación eléctrica en general
- Hidroneumáticos
