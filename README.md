# LUMAI — Plataforma Turística de Catálogo y Ventas por WhatsApp

Plataforma profesional de excursiones y experiencias turísticas en la **Região dos Lagos (Brasil)** y **Río de Janeiro**.

Diseñada bajo un modelo de conversión directa a WhatsApp: la web opera como catálogo exhaustivo, herramienta de información y captación de clientes. **Todas las ventas, disponibilidad y confirmaciones de reserva se gestionan por WhatsApp**, sin checkout ni almacenamiento sensible de datos personales.

---

## 🌴 Destinos y Catálogo

El catálogo incluye **12 excursiones iniciales** divididas en 4 destinos:

1. **Arraial do Cabo**
   - Paseo en Cuatriciclo (off-road, guía, desierto de Praia Grande)
   - Buggy Tradicional (mirantes, Lagoa Vermelha, praias)
   - Buggy a Arubinha (4 horas, Ponta de Alcaíra, recogida opcional en posada)
   - Paseo en Barco Compartido (Ilha do Farol, Praia do Forno, Gruta Azul, promo 2x1 caipirinha)
   - Buceo con Cilindro (experiencia scuba con formulario de equipamiento individual)
2. **Cabo Frio**
   - Paseo en Lancha Privada (hasta 9 pasajeros, opciones A/B/C, parrillada opcional)
   - City Tour Cabo Frio (salida de Arraial, Forte São Mateus, 20 fotos de cortesía)
3. **Armação dos Búzios**
   - Paseo en Barco Compartido (12 playas y 3 islas, 3 paradas de baño)
   - Paseo en Lancha Privada (4 horas, atención bilingüe)
   - City Tour Privado Arraial → Búzios (día completo, paseo en barco y almuerzo)
4. **Río de Janeiro**
   - Un Día en Río (completo: Cristo Redentor, Catedral, Maracanã, Selarón, almuerzo)
   - Río Express (Cristo Redentor y Pan de Azúcar)

---

## 📱 Configuración Centralizada de WhatsApp

El número comercial está centralizado en un único archivo:
`src/config/site.ts`

```ts
export const whatsappConfig = {
  number: "5521972604116",
  baseUrl: "https://wa.me/5521972604116",
  displayNumber: "+55 21 97260-4116",
};
```

Cualquier cambio de número se realiza exclusivamente en ese archivo.

---

## 🌐 Internacionalización (i18n)

Soporta 3 idiomas de manera nativa mediante rutas localizadas:
- **Portugués de Brasil (`pt-BR`)**: Idioma predeterminado
- **Español (`es`)**
- **Inglés (`en`)**

Las rutas están estructuradas como `/[locale]/...` con redirección automática desde la raíz `/`.
Los mensajes generados para WhatsApp se redactan automáticamente en el idioma seleccionado por el usuario.

---

## 🛠️ Stack Tecnológico

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Lenguaje**: TypeScript
- **Estilos**: Tailwind CSS v4
- **Internacionalización**: next-intl
- **Validación**: Zod
- **SEO**: Dynamic Sitemap XML (`/sitemap.xml`), Robots (`/robots.txt`), OpenGraph, JSON-LD Schema.org (`TouristTrip`)

---

## 🚀 Instalación y Ejecución Local

### Prerrequisitos
- Node.js 20+ (probado en v24.21.0)
- npm 10+

### Pasos

1. Clonar o acceder a la carpeta del proyecto:
```bash
cd lumai
```

2. Instalar dependencias:
```bash
npm install
```

3. Variables de entorno (opcional):
```bash
cp .env.example .env.local
```

4. Ejecutar en modo desarrollo:
```bash
npm run dev
```
Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

5. Generar build de producción y comprobar tipo/rutas:
```bash
npm run build
npm run start
```

---

## 📋 Lista de Pendientes Comerciales y Legales para Lanzamiento

Antes de la publicación comercial definitiva, se recomienda completar los siguientes puntos:

1. **Tarifario autorizado**: Definir la lista de precios oficial por excursión para incorporarla cuando corresponda.
2. **Autorización comercial de fotografías**: Verificar formalmente los derechos de uso comercial de todas las imágenes provistas.
3. **Datos societarios y fiscales**: Incorporar CNPJ, razón social y número CADASTUR en los términos y política de privacidad.
4. **Tasas de embarque**: Confirmar la vigencia y montos actuales de la tasa de embarque de barco (R$ 15) y buceo (R$ 10) en Arraial do Cabo.
5. **Políticas de cancelación de operadores**: Validar las políticas específicas de cada operador para incorporarlas al anexo de cancelaciones.
