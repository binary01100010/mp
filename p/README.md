# P

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.10.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

## Navigation im Portfolio

Die Startseite wird von `Home` gerendert. `App` enthält den gemeinsamen Header,
das Hamburger-Menü und den Router-Outlet.

| URL | Komponente |
| --- | --- |
| `/` | Home |
| `/impressum` | LegalNotice |
| `/datenschutz` | PrivacyDialog |

Die Links im Footer verwenden `routerLink`. Der Zurück-Link in den rechtlichen
Seiten nutzt `routerLink="/"` und `fragment="footer"`. Beim Kontaktformular
verweist der Link auf `/datenschutz?from=contact`, damit die Rückkehr zum
Abschnitt `mailRequest` führt. Das Router-Scrolling ist in `app.config.ts`
konfiguriert.

Die Platzhalter im Impressum sind vor der Veröffentlichung durch die eigenen
Angaben zu ersetzen. Der bestehende Datenschutztext bleibt unverändert.

Der Standard-Basispfad in `index.html` ist `/`. Die Datei `public/.htaccess`
enthält einen SPA-Fallback für Apache-Hosting, damit direkte Aufrufe und
Neuladen der Routen funktionieren. Bei einer Bereitstellung in einem
Unterordner müssen der Basispfad und gegebenenfalls die absoluten API- und
Übersetzungspfade an den Hosting-Pfad angepasst werden.
