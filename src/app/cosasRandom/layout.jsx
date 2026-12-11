// globals.css ya se carga desde el layout raíz (src/app/layout.jsx)

export default function RootLayout ({ children }) { // creamos el element
  return (
    <html lang='en'>
      <head />
      <body>
        {children}
      </body>

    </html>
  )
}
