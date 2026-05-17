# API Hacienda CR — Explorador

Interfaz open-source para explorar la API pública del Ministerio de Hacienda de Costa Rica.

Consulta contribuyentes, tipos de cambio, exoneraciones, catálogo CABYS, productores agropecuarios y registros de pesca desde un solo lugar.

## Servicios disponibles

| Servicio | Descripción |
|---|---|
| Consultar Contribuyente | Nombre, régimen, situación tributaria y actividades económicas |
| Verificar Exoneración | Validez, porcentaje y fechas por número de autorización |
| Catálogo CABYS | Búsqueda de bienes y servicios por código o descripción |
| Tipo de Cambio | Cotización oficial del dólar y euro con gráfico histórico |
| Productores Agropecuarios | Información del MAG sobre productores registrados |
| Registro de Pesca | Datos de INCOPESCA sobre productores pesqueros |

## Stack

- [Next.js 16](https://nextjs.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lightweight Charts (TradingView)](https://www.tradingview.com/lightweight-charts/)
- Datos de [api.hacienda.go.cr](https://api.hacienda.go.cr/docs)

## Desarrollo

```bash
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # producción
npm run lint    # eslint
```

## Desarrollador

**Donald Miguel Jacamo Estrada**

- [Portafolio](https://www.djacamo01.dev/)
- [GitHub](https://github.com/Djacamo01)
- [LinkedIn](https://www.linkedin.com/in/donald-miguel-jacamo-estrada-0218551a1/)

## Licencia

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
