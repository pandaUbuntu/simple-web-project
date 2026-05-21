const form = document.getElementById('registrationForm');

form.onsubmit = (event) => {
    event.preventDefault();

    const name = form.elements['usernameName'].value;
    const email = form.elements['emailName'].value;
    const password = form.elements['passwordName'].value;
    const confirmPassword = form.elements['confirmPasswordName'].value;
    const birthDate = form.elements['birthDayName'].value;
    const country = form.elements['countryName'].value;
    const gender = form.elements['genderName'].value;
    const terms = form.elements['termsName'].checked;

    console.log(birthDate);

    if (name.length < 2) {
        alert("Ім'я повинно містити не менше 2 символів.");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert("Будь ласка, введіть дійсну електронну адресу.");
        return;
    }

    if (password.length < 6) {
        alert("Пароль повинен містити не менше 6 символів.");
        return;
    }

    if (new Date(birthDate) > new Date()) {
        alert("Дата народження не може бути в майбутньому.");
        return;
    }

    if (password !== confirmPassword) {
        alert("Паролі не співпадають.");
        return;
    }

    if (!terms) {
        alert("Будь ласка, погодьтеся з умовами використання.");
        return;
    }

    alert("Реєстрація успішна!");

    const user = {
        name: name,
        email: email,
        password: password,
        country: country,
        gender: gender,
        birthDate: birthDate
    }
}