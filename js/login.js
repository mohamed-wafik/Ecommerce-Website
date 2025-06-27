const formLogin = document.querySelector(".login-section form");

formLogin.addEventListener("submit", async (e) => {
  e.preventDefault();

  const username = formLogin.querySelector('input[name="username"]').value;
  const password = formLogin.querySelector('input[name="password"]').value;

  try {
    const response = await fetch("https://fakestoreapi.com/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        password,
      }),
    });

    if (!response.ok) {
      throw new Error("بيانات الدخول غير صحيحة");
    }

    const data = await response.json();

    localStorage.setItem("token", data.token);

    window.location.href = "index.html";
  } catch (err) {
    console.error("حدث خطأ:", err.message);
  }
});
