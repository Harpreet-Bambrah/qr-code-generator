# QR Code Generator

A static QR generator using HTML, CSS, JavaScript and Canvas. It generates QR codes locally from text or URLs, with a live preview and three PNG resolution options. The example URL is fictional and uses example.com.

## Run locally

Extract all files into one folder and open index.html. No installation or build is required. PNG dimensions depend on content length and the selected resolution.

## Publish on GitHub Pages

Create a repository named qr-code-generator and upload the extracted files to the root. In Settings → Pages, select Deploy from a branch, then select main and / (root).

## Encoder attribution

qr-encoder.js wraps the MIT-licensed QRCode for JavaScript code by Kazuhiko Arase from the vendored copy distributed with qrcode-terminal. See THIRD-PARTY-LICENSE.txt and the file headers. Non-ASCII content is encoded as UTF-8 bytes. Readers that assume a different byte encoding may display it differently.
