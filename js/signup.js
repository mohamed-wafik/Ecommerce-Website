const formSign = document.querySelector(".signup-section form");

formSign.addEventListener("submit", async (e) => {
  e.preventDefault();

  const fullname = formSign.querySelector('input[name="fullname"]').value;
  const username = formSign.querySelector('input[name="name"]').value;
  const password = formSign.querySelector('input[name="password"]').value;
  const confirmPassword = formSign.querySelector(
    'input[name="confirm-password"]'
  ).value;

  if (password !== confirmPassword) {
    return;
  }

  const [firstname, ...rest] = fullname.split(" ");
  const lastname = rest.join(" ") || "";

  try {
    const response = await fetch("https://fakestoreapi.com/users", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: `${username}@example.com`,
        username,
        password,
        name: {
          firstname,
          lastname,
        },
        address: {
          city: "dummy",
          street: "dummy street",
          number: 1,
          zipcode: "00000",
          geolocation: {
            lat: "0.000",
            long: "0.000",
          },
        },
        phone: "000-000-0000",
      }),
    });

    if (!response.ok) {
      throw new Error("Failed to create account");
    }

    const data = await response.json();
    console.log("User created:", data);

    window.location.href = "index.html";
  } catch (err) {
    console.error("Error", err.message);
  }
});
