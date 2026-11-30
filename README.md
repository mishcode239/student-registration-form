# Student Registration Form

A responsive, beginner friendly student registration form built with HTML, CSS, and JavaScript. It demonstrates common form controls, client side validation, and an accessible confirmation state.

## Features

- Full name, email, mobile number, course, and gender fields
- Password and confirmation checks, with show/hide controls
- Required terms agreement
- Inline validation with helpful error messages
- Confirmation screen after a valid submission
- Responsive layout for desktop, tablet, and mobile screens
- No frameworks, build tools, or server required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.
3. Complete the form to see the validation and confirmation states.

You can also serve the folder with any static file server. For example, with Python installed, run `python -m http.server 8000` from this folder and visit `http://localhost:8000`.

## How it works

The browser validates the form fields in `script.js`. A successful submission displays a confirmation message in the current page. This demonstration does not save or send personal data to a server. A production registration flow should use a secure backend, server side validation, and a clear privacy notice.

## Project structure

```text
student-registration-form/
├── index.html
├── styles.css
├── script.js
├── README.md
├── LICENSE
└── .gitignore
```

## Future improvements

- Connect the form to a secure registration API.
- Add a course catalog and email confirmation.
- Add automated accessibility and browser tests.

## License

This project is available under the MIT License. See [LICENSE](LICENSE).
