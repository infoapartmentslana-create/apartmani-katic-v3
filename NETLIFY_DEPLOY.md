# Apartmani Katić - objava na Netlifyju

Projekt je pripremljen tako da Netlify poslužuje javnu stranicu i administraciju, Netlify Functions obrađuju API zahtjeve, a Netlify Blobs trajno sprema cijene i zauzete dane.

## Lokalno pokretanje

1. Instaliraj ovisnosti naredbom `npm install`.
2. Kopiraj `.env.example` u `.env` i upiši lokalno korisničko ime, lozinku i sigurnosni ključ.
3. Pokreni `npm start`.
4. Otvori `http://127.0.0.1:5500`.
5. Administracija je na `/admin.html`.

Lokalni server koristi isti Functions kod kao Netlify, ali Blob podatke sprema samo u lokalnu `.netlify` mapu. Nakon što projekt bude povezan s Netlify Project ID-jem, stvarno Netlify razvojno okruženje pokreće se naredbom `npm run dev:netlify`.

`.env` i `.admin.env` su namjerno isključeni iz Gita i ne smiju se objaviti.

## Prva objava

1. Projekt spremi u privatni GitHub repozitorij.
2. U Netlifyju odaberi **Add new project > Import an existing project** i poveži repozitorij.
3. Netlify automatski čita `netlify.toml`, pokreće `npm run build` i objavljuje mapu `dist` zajedno s funkcijama.
4. U **Project configuration > Environment variables** dodaj:
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
   - `SESSION_SECRET`
5. `SESSION_SECRET` treba biti nasumičan i imati najmanje 32 znaka. Može se generirati lokalno naredbom:

   `node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"`

6. Pokreni novi production deploy nakon spremanja varijabli.
7. Provjeri javni kalendar i prijavu na `https://ADRESA-PROJEKTA.netlify.app/admin.html`.
8. Kontakt forma već je povezana s Web3Forms računom za `apartmanikatic.rtina@gmail.com`; u Netlifyju nije potrebno uključivati Forms niti postavljati obavijesti.
9. Nakon objave pošalji jedan probni upit i potvrdi da je stigao u ulaznu poštu (po potrebi provjeri i Spam/Neželjenu poštu).

## Domena apartmanikatic.com

1. U Netlifyju otvori **Domain management > Add domain > Add a domain you already own** i upiši `apartmanikatic.com`.
2. U Cloudflare DNS-u postavi zapise koje Netlify prikaže pod **Pending DNS verification**.
3. Preporučena konfiguracija je `@` CNAME prema `apex-loadbalancer.netlify.com` i `www` CNAME prema Netlify adresi projekta.
4. Oba Cloudflare zapisa ostavi na **DNS only** dok Netlify ne izda HTTPS certifikat.
5. U Netlifyju postavi `apartmanikatic.com` kao primarnu domenu.

## Kako se sprema kalendar

- Svaki apartman ima zaseban zapis u Blob spremištu `apartmani-katic-calendar`.
- Prije prve administratorske promjene javna stranica koristi sezonske cijene ugrađene u frontend.
- Nakon klika na **Spremi promjene**, izmijenjeni dani trajno ostaju spremljeni i preživljavaju svaki novi deploy.
- Administratorska sesija traje osam sati i čuva se u sigurnom, potpisanom `HttpOnly` cookieju.
- Neuspjele prijave ograničene su po IP adresi.

## Sigurnosna kopija

U Netlify projektu otvori **Blobs**, zatim spremište `apartmani-katic-calendar`. Ondje se mogu pregledati i preuzeti zapisi za `apt-1`, `apt-2` i `apt-3`.

## Važno

- Projekt objavljuj preko Git integracije ili Netlify CLI-ja. Običan drag-and-drop statičnih datoteka nije dovoljan za Functions.
- Administratorske podatke postavljaj isključivo kao Netlify environment variables.
- Nakon javne objave postavi novu, jedinstvenu administratorsku lozinku.
