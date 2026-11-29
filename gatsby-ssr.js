// Nginx fills these attributes from GeoIP; rendering can consume them later.
export const onRenderBody = ({ setHtmlAttributes }) => {
  setHtmlAttributes({
    "data-visitor-country": "",
    "data-visitor-latitude": "",
    "data-visitor-longitude": "",
  })
}
