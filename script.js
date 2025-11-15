//https://690f630b45e65ab24ac39eed.mockapi.io/phoneBook
const apiUrl = "https://690f630b45e65ab24ac39eed.mockapi.io/phoneBook";
let allContacts = [];
//phone book submit
const phoneBook = document.getElementById("phoneBook");
const contactList = document.getElementById("contactList");
//const displayContact = document.getElementById("displayContact");
const exampleModal = document.getElementById("exampleModal");
const updateContact = document.getElementById("updateContact");
const searchContact = document.getElementById("searchContact");

phoneBook.addEventListener("submit", async (e) => {
  e.preventDefault();
  //JS Object
  const newContact = {
    name: document.getElementById("name").value.trim(),
    phoneno: document.getElementById("phno").value.trim(),
    email: document.getElementById("email").value.trim(),
    address: document.getElementById("address").value.trim(),
  };

  //convert to JSON and post to api
  try {
    const response = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-type": "application/json" },
      body: JSON.stringify(newContact),
    });

    if (response.ok) {
      phoneBook.reset();
      //Fetch all contacts
      fetchContacts();
    }
  } catch (error) {
    console.error("Error in adding contact", error);
  }
});

//fetch all contacts

const fetchContacts = async () => {
  try {
    const response = await fetch(apiUrl);
    allContacts = await response.json();
    displayContacts(allContacts);
  } catch (error) {
    console.error("Error fetching contacts:", error);
  }
};

//To display contacts
const displayContacts = (data) => {
  const tbody = document.querySelector("#displayContact tbody");
  tbody.innerHTML = "";
  if (!data || data.length === 0) {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td colspan="6" class="text-center text-danger fw-bold py-3">
      No data found
      </td>
    `;
    tbody.appendChild(tr);
  }
  data.forEach((contacts, index) => {
    const tr = document.createElement("tr");
    tr.classList.add("text-center", "align-middle");
    tr.innerHTML = `<td>${index + 1}</td>
          <td class="contactName">${contacts.name}</td>
          <td class="contactPhoneno">${contacts.phoneno}</td>
          <td>${contacts.email}</td>
          <td>${contacts.address}</td>
           <td><button type="submit" class="btn btn-warning me-2" data-bs-toggle="modal" data-bs-target="#exampleModal"
data-id='${contacts.id}' data-name='${contacts.name}' data-phoneno='${
      contacts.phoneno
    }' data-email='${contacts.email}' data-address='${
      contacts.address
    }'><i class="fa-solid fa-pen-to-square"></i></button><button class="btn btn-danger" id='delete${
      contacts.id
    }' onclick=deleteContact(${
      contacts.id
    })><i class="fa-solid fa-trash"></i></button></td>`;

    tbody.appendChild(tr);
  });
};

//Edit contact
exampleModal.addEventListener("show.bs.modal", (e) => {
  const selectedtr = e.relatedTarget;
  const id = selectedtr.getAttribute("data-id");

  const name = selectedtr.getAttribute("data-name");
  const phoneNo = selectedtr.getAttribute("data-phoneno");
  const email = selectedtr.getAttribute("data-email");
  const address = selectedtr.getAttribute("data-address");
  //console.log(id,name,phoneNo,address)
  document.getElementById("editId").value = id;
  document.getElementById("editName").value = name;
  document.getElementById("editPhoneno").value = phoneNo;
  document.getElementById("editEmail").value = email;
  document.getElementById("editAddress").value = address;
});

//Update contact

updateContact.addEventListener("click", async () => {
  const id = document.getElementById("editId").value;
  const updateContact = {
    name: document.getElementById("editName").value.trim(),
    phoneno: document.getElementById("editPhoneno").value.trim(),
    email: document.getElementById("editEmail").value.trim(),
    address: document.getElementById("editAddress").value.trim(),
  };
  try {
    const response = await fetch(`${apiUrl}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updateContact),
    });
    if (response.ok) {
      const modalInstance = bootstrap.Modal.getInstance(exampleModal);
      modalInstance.hide();
      //refresh table
      fetchContacts();
    }
  } catch (error) {
    console.error("Error in Update Contact", error);
  }
});

//Delete contact
async function deleteContact(id) {
  if (confirm("Are you sure?")) {
    await fetch(`${apiUrl}/${id}`, { method: "DELETE" });
  }
  fetchContacts();
}

//Serach
searchContact.addEventListener("keyup", (event) => {
  const searchValue = event.target.value.toLowerCase();

  const filtered = allContacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchValue) ||
      contact.phoneno.toString().includes(searchValue)
  );

  displayContacts(filtered);
});

//Page load data fetching
document.addEventListener("DOMContentLoaded", () => {
  fetchContacts();
});
