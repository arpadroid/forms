# README - **_`@arpadroid/forms`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/forms) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/forms/issues) | 📋 [Custom Elements](custom-elements.json) | 🤝 [Contributing](#contributing)

> Browser-first form components for the Arpadroid ecosystem. The package ships an ESM bundle, TypeScript declarations, field components, themes, locale assets, and a custom-elements manifest.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Scope](#scope)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Package Surface](#package-surface)
- [Components](#components)
- [Form API](#form-api)
- [Themes and Icons](#themes-and-icons)
- [Internationalization](#internationalization)
- [TypeScript](#typescript)
- [Side Effects](#side-effects)
- [Development](#development)
- [Contributing](#contributing)
- [License](#license)

</details>

## Scope

`@arpadroid/forms` provides custom elements for declarative forms and a `FormComponent` JavaScript API for values, validation, and submission. Included field families cover text, numeric, date and time, selection, checkbox, radio, file, image, group, array, and hidden inputs.

The package does not include a server-side form handler, framework adapter, persistence layer, or CLI. It expects browser DOM APIs and the Arpadroid UI, list, message, internationalization, and utility packages declared as peers.

## Requirements

Runtime consumers need a modern browser with custom elements and standard DOM, file, observer, and internationalization APIs.

The supported package installation and development runtimes are Node.js 22.22 or newer and npm 10.9.3 or newer.

Install the peer packages declared by this release:

- `@arpadroid/i18n` `^1.1.0`
- `@arpadroid/lists` `^1.1.0`
- `@arpadroid/messages` `^1.1.0`
- `@arpadroid/tools` `^1.1.0`
- `@arpadroid/ui` `^1.1.0`

## Installation

```bash
npm install @arpadroid/forms \
  @arpadroid/i18n@^1.1.0 @arpadroid/lists@^1.1.0 \
  @arpadroid/messages@^1.1.0 @arpadroid/tools@^1.1.0 \
  @arpadroid/ui@^1.1.0
```

## Quick Start

Import the root entry once. It registers the public form and field custom elements.

```javascript
import '@arpadroid/forms';
```

Load the default form and UI icon styles:

```html
<link rel="stylesheet" href="/node_modules/@arpadroid/ui/dist/material-symbols/outlined.css" />
<link rel="stylesheet" href="/node_modules/@arpadroid/forms/dist/themes/default/default.min.css" />
```

Create a form declaratively:

```html
<arpa-form id="profile-form" title="Profile">
    <text-field id="name" label="Name" required></text-field>
    <email-field id="email" label="Email" required></email-field>
    <submit-button>Save profile</submit-button>
</arpa-form>

<script type="module">
    import '@arpadroid/forms';

    const form = document.querySelector('#profile-form');
    form.onSubmit(payload => {
        console.log(payload.values);
        return true;
    });
</script>
```

The root entry is also the named class and type source:

```javascript
import { FormComponent, TextField } from '@arpadroid/forms';

customElements.whenDefined('text-field').then(() => {
    console.log(customElements.get('text-field') === TextField); // true
});

const form = new FormComponent({ hasMessages: false });
console.log(form.getValues());
```

The documented build-configuration subpath is available separately:

```javascript
import config from '@arpadroid/forms/arpadroid.config';

console.log(config.buildType); // uiComponent
```

## Package Surface

| Entry or asset                              | Purpose                                                            |
| ------------------------------------------- | ------------------------------------------------------------------ |
| `@arpadroid/forms`                          | Registers elements and exports the public JavaScript classes       |
| `@arpadroid/forms/arpadroid.config`         | Arpadroid build configuration for tools that consume form projects |
| `@arpadroid/forms/themes/*`                 | Public theme asset wildcard mapped to `dist/themes/*`              |
| `dist/@types/types.compiled.d.ts`           | TypeScript entry selected by the package exports map               |
| `custom-elements.json`                      | Custom Elements Manifest for editor and tooling integrations       |
| `dist/i18n/en.json` and `dist/i18n/es.json` | Component locale assets                                            |
| `dist/themes/default/default.min.css`       | Default form theme                                                 |
| `dist/themes/dark/dark.min.css`             | Dark theme additions                                               |
| `dist/themes/mobile/mobile.min.css`         | Mobile theme additions                                             |

The package is ESM-only (`"type": "module"`). It intentionally has no CommonJS entry or command-line interface. Use named root imports rather than internal `src/` paths.

## Components

Importing the root entry registers these component families:

| Category        | Custom elements                                                                                                                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Form            | `arpa-form`, `submit-button`, `reset-field`                                                                                                                                                                 |
| Base and layout | `arpa-field`, `group-field`, `array-field`                                                                                                                                                                  |
| Text            | `text-field`, `textarea-field`, `password-field`, `email-field`, `url-field`, `tel-field`, `search-field`                                                                                                   |
| Numeric         | `number-field`, `range-field`, `color-field`                                                                                                                                                                |
| Date and time   | `date-field`, `date-time-field`, `time-field`, `week-field`, `month-field`                                                                                                                                  |
| Choice          | `select-field`, `select-combo`, `select-option`, `select-options`, `checkbox-field`, `checkboxes-field`, `checkbox-option`, `radio-field`, `radio-option`, `options-field`, `field-option`, `field-options` |
| Files and tags  | `file-field`, `file-item`, `file-list`, `image-field`, `image-item`, `image-list`, `tag-field`, `tag-option`                                                                                                |
| Hidden          | `hidden-field`                                                                                                                                                                                              |

The root exports the corresponding JavaScript classes listed in `src/exports.js`. The custom-elements manifest is the authoritative inventory for attributes, methods, events, and slots.

## Form API

After the element is ready, use the `FormComponent` methods to manage values and submission:

```javascript
const form = document.querySelector('arpa-form');

form.getValues();
form.setValues({ name: 'Ada' });
form.setInitialValues({ email: 'ada@example.com' });
form.getField('name')?.setValue('Grace');
form.getFields();

form.onSubmit(async payload => {
    await saveProfile(payload.values);
    return true;
});
```

Fields publish `change` events through the observer API. The form also emits a form-level `change` payload containing the changed field and form instance.

## Themes and Icons

Themes are generated from the package's default, dark, and mobile style sources. They can be imported by URL or mapped through a bundler:

```html
<link rel="stylesheet" href="/node_modules/@arpadroid/forms/dist/themes/default/default.min.css" />
<link rel="stylesheet" href="/node_modules/@arpadroid/forms/dist/themes/dark/dark.min.css" />
<link rel="stylesheet" href="/node_modules/@arpadroid/forms/dist/themes/mobile/mobile.min.css" />
```

Material Symbols are provided by `@arpadroid/ui`, not duplicated by this package:

```html
<link rel="stylesheet" href="/node_modules/@arpadroid/ui/dist/material-symbols/outlined.css" />
```

## Internationalization

The generated locale assets are published under `dist/i18n/en.json` and `dist/i18n/es.json`. Components use the shared `@arpadroid/i18n` runtime peer for lookup and rendering.

## TypeScript

Declarations resolve from the `exports` map in bundler-style module resolution. Public configuration types include form, field, options, file, image, selection, date, password, range, number, search, group, checkbox, and text-area types.

```typescript
import { FormComponent, type FormConfigType } from '@arpadroid/forms';

const config: FormConfigType = { hasMessages: false };
const form = new FormComponent(config);
const values: Record<string, unknown> = form.getValues();
```

## Side Effects

The root import intentionally registers custom elements and therefore has side effects. Bundlers must not treat the root as globally side-effect-free. The build configuration subpath only exports configuration data.

## Development

```bash
npm ci
npm run clean
npm install
npm run build
npm run check:types
npm run lint
npm test
```

The standard `clean` command removes installed dependencies and the lockfile. Reinstall immediately after it before running another npm script. `prepublishOnly` performs that reinstall and then runs the build, type, lint, and test gates against the release environment.

## Contributing

Open an [issue](https://github.com/arpadroid/forms/issues/new) describing the proposed change before starting implementation work. The custom-elements manifest and public package surface should be regenerated after public API changes.

## License

MIT License - see [LICENSE](LICENSE) for details.
