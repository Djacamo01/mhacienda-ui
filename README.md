<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js">
  <img src="https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind">
  <img src="https://img.shields.io/badge/Chart-TradingView-2962FF?style=for-the-badge&logo=tradingview&logoColor=white" alt="TradingView">
  <img src="https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge" alt="MIT">
</p>

<h1 align="center">
  <span style="color:#002B7F">🇨🇷</span> API Hacienda CR
</h1>

<p align="center">
  <b>Explorador open-source</b> para la API pública del <br/>
  Ministerio de Hacienda de Costa Rica
</p>

<p align="center">
  <a href="https://api.hacienda.go.cr/docs" target="_blank">📡 Documentación de la API</a>
  ·
  <a href="https://www.hacienda.go.cr" target="_blank">🏛️ Ministerio de Hacienda</a>
</p>

---

## ✨ ¿Qué es esto?

Una interfaz web moderna para consultar en tiempo real los datos fiscales públicos de Costa Rica. Conecta directamente con la **API oficial de Hacienda** y presenta la información de forma clara, rápida y responsive.

<p align="center">
  <img src="https://img.shields.io/badge/Hecho_en-Costa_Rica-002B7F?style=flat-square&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA5MCA1NCI+PHJlY3QgeT0iMCIgd2lkdGg9IjkwIiBoZWlnaHQ9IjEwLjgiIGZpbGw9IiMwMDJCN0YiLz48cmVjdCB5PSIxMC44IiB3aWR0aD0iOTAiIGhlaWdodD0iMTAuOCIgZmlsbD0iI0ZGRkZGRiIvPjxyZWN0IHk9IjIxLjYiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMC44IiBmaWxsPSIjQ0UxMTI2Ii8+PHJlY3QgeT0iMzIuNCIgd2lkdGg9IjkwIiBoZWlnaHQ9IjEwLjgiIGZpbGw9IiNGRkZGRkYiLz48cmVjdCB5PSI0My4yIiB3aWR0aD0iOTAiIGhlaWdodD0iMTAuOCIgZmlsbD0iIzAwMkI3RiIvPjwvc3ZnPg==" alt="CR">
</p>

---

## 🚀 Servicios disponibles

| # | Servicio | Descripción | Endpoint |
|---:|---|---|---|
| 🔍 | **Consultar Contribuyente** | Nombre, régimen, situación tributaria y actividades económicas | `POST /fe/ae` |
| ✅ | **Verificar Exoneración** | Validez, porcentaje y fechas por número de autorización | `GET /fe/ex` |
| 📦 | **Catálogo CABYS** | Bienes y servicios por código o descripción, categorías e impuestos | `GET /cabys` |
| 💱 | **Tipo de Cambio** | Cotización oficial del dólar y euro con gráfico histórico | `GET /indicadores/tc` |
| 🌾 | **Productores Agropecuarios** | Información del MAG sobre productores registrados | `GET /agropecuario` |
| 🎣 | **Registro de Pesca** | Datos de INCOPESCA sobre productores pesqueros | `GET /pesca` |

---

## 🧰 Stack tecnológico

<table>
  <tr>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/nextauthjs/next-auth/main/docs/static/img/logo/nextjs-logo.png" width="40" alt="Next.js">
      <br/><b>Next.js 16</b>
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/tailwindlabs/tailwindcss/next/.github/logo-dark.svg" width="40" alt="Tailwind">
      <br/><b>Tailwind v4</b>
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/tradingview/lightweight-charts/master/.github/logo.svg" width="40" alt="TradingView">
      <br/><b>Lightweight Charts</b>
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/microsoft/TypeScript/main/doc/logo.svg" width="40" alt="TypeScript">
      <br/><b>TypeScript</b>
    </td>
    <td align="center" width="96">
      <img src="https://raw.githubusercontent.com/vercel/turborepo/main/docs/public/logo.svg" width="40" alt="Turbopack">
      <br/><b>Turbopack</b>
    </td>
  </tr>
</table>

---

## 🛠️ Desarrollo

```bash
# Clonar el repo
git clone https://github.com/Djacamo01/mhacienda-ui.git
cd mhacienda-ui

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
```

> Abrí [**http://localhost:3000**](http://localhost:3000) en tu navegador.

| Comando | Qué hace |
|---|---|
| `npm run dev` | Levanta el servidor de desarrollo con Turbopack |
| `npm run build` | Build de producción optimizado |
| `npm run start` | Inicia la versión de producción |
| `npm run lint` | Corre ESLint |

---

## 📂 Estructura del proyecto

```
src/
├── app/
│   ├── page.tsx                  # Home — servicios y resumen
│   ├── layout.tsx                # Layout con navbar y footer
│   ├── globals.css               # Estilos globales y colores CR
│   ├── contribuyentes/
│   ├── exoneraciones/
│   ├── cabys/
│   ├── indicadores/              # Tipo de cambio + chart
│   ├── agropecuario/
│   ├── pesca/
│   └── api/                      # API routes (proxies a Hacienda)
├── components/
│   ├── FinancialChart.tsx        # Gráfico con TradingView
│   ├── ui.tsx                    # Badge, Skeleton, EmptyState
│   └── ...
└── lib/
    └── api.ts                    # Cliente HTTP para api.hacienda.go.cr
```

---

## 👨‍💻 Desarrollador

<table>
  <tr>
    <td align="center">
      <b>Donald Miguel Jacamo Estrada</b><br/><br/>
      <a href="https://www.djacamo01.dev/" target="_blank">
        <img src="https://img.shields.io/badge/🌐_Portafolio-djacamo01.dev-002B7F?style=for-the-badge" alt="Web">
      </a>
      <br/><br/>
      <a href="https://github.com/Djacamo01" target="_blank">
        <img src="https://img.shields.io/badge/GitHub-Djacamo01-181717?style=for-the-badge&logo=github" alt="GitHub">
      </a>
      <br/><br/>
      <a href="https://www.linkedin.com/in/donald-miguel-jacamo-estrada-0218551a1/" target="_blank">
        <img src="https://img.shields.io/badge/LinkedIn-Profile-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn">
      </a>
    </td>
  </tr>
</table>

---

## 📄 Licencia

```
MIT License

Copyright (c) 2026 Donald Miguel Jacamo Estrada

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">
  <sub>Hecho con ❤️ desde Costa Rica 🇨🇷</sub>
</p>
