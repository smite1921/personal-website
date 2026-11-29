# Personal Website

My personal portfolio website showcasing my experience, projects, and contact information.

**Live Site:** https://www.smitpatel.me/

## Setup

To run locally:

1. Navigate into the project directory
2. Run `npm install` to install dependencies
3. Run `npm run develop` to start the development server at http://localhost:8000

## Credits

**Design Assets:**

- CN Tower skyline designed by [Freepik](https://www.freepik.com/)
- Helicopter & clouds designed by [pch.vector / Freepik](https://www.freepik.com)
- Social media & Android icons by [Icon Monstr](https://iconmonstr.com/)

## License

MIT License - see [LICENSE](LICENSE) for details.

## Screenshots

<img src="static/preview.png" align="center" width=65%/>
<br></br>
<img src="https://user-images.githubusercontent.com/43019533/95948979-b5815a00-0dbf-11eb-9d4b-6447b7d89340.png" align="left" width=40%/>

## Visitor location data

Gatsby adds three empty attributes to the outer `<html>` element:

```html
<html
  data-visitor-country=""
  data-visitor-latitude=""
  data-visitor-longitude=""
></html>
```

The companion `nginx-config` repository fills them from the local GeoLite2 City
IP database when serving HTML. The database uses the connecting IP; it must use
trusted real-IP handling if a proxy is added later. No IP address is included in
these attributes and no browser location permission or extra lookup request is
needed.

| Attribute                | Value                                     | Unknown or local development |
| ------------------------ | ----------------------------------------- | ---------------------------- |
| `data-visitor-country`   | Two-letter country code, such as `CA`     | Empty string                 |
| `data-visitor-latitude`  | Approximate latitude as a numeric string  | Empty string                 |
| `data-visitor-longitude` | Approximate longitude as a numeric string | Empty string                 |

This release only passes data: it does not change the location text or skyline.
Future browser-side React code can read `document.documentElement.dataset` after
startup. Validate values and treat empty coordinates as missing, not zero. Do not
read `document` during Gatsby's build. IP coordinates are approximate and may
reflect a VPN exit location. Missing fields can occur independently.

Deploy this marker-only website before enabling Nginx injection. Personalized
HTML must not be shared through a CDN cache; the Nginx configuration sends it with
`Cache-Control: private, no-store`. Shared assets remain unpersonalized. Keep these
attribute names and empty marker values synchronized with the Nginx replacement
rules. Direct static hosting without substitution remains valid.
