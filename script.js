const fetchBtn = document.getElementById("fetchBtn");
const userContainer = document.getElementById("userContainer");
const loading = document.getElementById("loading");

fetchBtn.addEventListener("click", fetchUsers);

function fetchUsers() {

    userContainer.innerHTML = "";
    loading.textContent = "Loading data...";

    fetch("https://jsonplaceholder.typicode.com/users")

        .then(response => {

            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }

            return response.json();
        })

        .then(users => {

            loading.textContent = "";

            users.forEach(user => {

                const card = document.createElement("div");
                card.classList.add("user-card");

                card.innerHTML = `
                    <h3>${user.name}</h3>
                    <p><strong>Email:</strong> ${user.email}</p>
                    <p><strong>Phone:</strong> ${user.phone}</p>
                    <p><strong>Website:</strong> ${user.website}</p>
                    <p><strong>Company:</strong> ${user.company.name}</p>
                `;

                userContainer.appendChild(card);
            });
        })

        .catch(error => {

            loading.textContent = "";

            userContainer.innerHTML = `
                <div class="user-card">
                    <h3>Error</h3>
                    <p>${error.message}</p>
                </div>
            `;
        });
}