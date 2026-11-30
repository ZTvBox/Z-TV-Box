# Player M3U8 (PWA + APK)

## Testar no PC (recomendado: http://localhost, que aceita streams http)
    cd m3u8-player
    python3 -m http.server 8080
Abra http://localhost:8080 → "Abrir arquivo" (seu .m3u8) ou cole a URL da lista.
Instalar como PWA: ícone de instalar na barra de endereço do Chrome/Edge.

## Gerar o APK (Capacitor + Android Studio)
    npm install
    npm run prep
    npx cap add android
    npm run sync
    npx cap open android      # Android Studio → Build > Build APK(s)
A configuração já libera http (cleartext/mixed content), necessário para streams http://.
No AndroidManifest.xml confira: android:usesCleartextTraffic="true" no <application>.
Para uso offline do app, baixe hls.min.js e mpegts.js para a pasta e troque as tags <script>.

## Limitações
- Em PWA servido por https, streams http:// são bloqueados (mixed content) → use localhost ou o APK.
- Baixar a lista por URL depende de CORS do servidor; se falhar, use "Abrir arquivo".
- Alguns servidores bloqueiam players de navegador (CORS); no APK (WebView) isso costuma funcionar melhor.
