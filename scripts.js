document.addEventListener("DOMContentLoaded", function() {
  const privateFields = document.getElementById("privateFields");
  const organizationFields = document.getElementById("organizationFields");
  const userTypeInputs = document.querySelectorAll('input[name="userType"]');
  const form = document.getElementById("registrationForm");

  const users = [];

  // Початково приховуємо додаткові поля
  privateFields.classList.add("hidden");
  organizationFields.classList.add("hidden");

  // Функція оновлення видимості полів залежно від типу користувача
  function updateFields() {
    const selectedType = document.querySelector('input[name="userType"]:checked');

    if (!selectedType) {
      privateFields.classList.add("hidden");
      organizationFields.classList.add("hidden");
      return;
    }

    if (selectedType.value === "private") {
      privateFields.classList.remove("hidden");
      organizationFields.classList.add("hidden");
    } else {
      organizationFields.classList.remove("hidden");
      privateFields.classList.add("hidden");
    }
  }

  // Обробка зміни типу користувача
  userTypeInputs.forEach(input => {
    input.addEventListener("change", updateFields);
  });

  // Обробка події натискання кнопки реєстрації
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const selectedType = document.querySelector('input[name="userType"]:checked');

    let userData = { username, password };

    if (selectedType) {
      if (selectedType.value === "private") {
        const surname = document.getElementById("surname").value;
        const name = document.getElementById("name").value;
        userData.type = "private";
        userData.surname = surname;
        userData.name = name;
      } else if (selectedType.value === "organization") {
        const orgName = document.getElementById("orgName").value;
        const orgAddress = document.getElementById("orgAddress").value;
        userData.type = "organization";
        userData.orgName = orgName;
        userData.orgAddress = orgAddress;
      }
    }

    users.push(userData);
    console.log("Зареєстровані користувачі:", users);
    alert("Користувач успішно зареєстрований!");
    form.reset();
    updateFields();
  });
});