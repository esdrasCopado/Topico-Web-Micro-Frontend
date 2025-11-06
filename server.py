#!/usr/bin/env python3
"""
Servidor HTTP simple para ejecutar la aplicación de microfrontends.
Uso: python server.py
"""
import http.server
import socketserver
import webbrowser
from pathlib import Path

PORT = 8000

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        super().end_headers()

def main():
    Handler = MyHTTPRequestHandler

    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print(f"🚀 Servidor iniciado en http://localhost:{PORT}")
        print(f"📂 Sirviendo archivos desde: {Path.cwd()}")
        print(f"\n✨ Abre tu navegador en: http://localhost:{PORT}")
        print(f"\n⏹️  Presiona CTRL+C para detener el servidor\n")

        # Intentar abrir el navegador automáticamente
        try:
            webbrowser.open(f'http://localhost:{PORT}')
        except:
            pass

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n\n🛑 Servidor detenido")

if __name__ == "__main__":
    main()
