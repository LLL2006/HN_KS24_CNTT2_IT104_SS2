const phoneBooks = [];

function addContact(name, phone, email) {
    const contact = {
        name: name,
        phone: phone, 
        email: email
    };
    phoneBooks.push(contact);
}

function displayContact() {
    console.log("Danh bạ điện thoại: ");
    phoneBooks.forEach((contact, index) => {
        console.log(`${index + 1}. Tên: ${contact.name}, SĐT: ${contact.phone}, Email: ${contact.email}`); 
    });
}

addContact("A", "0987654321", "a@gmail.com");
addContact("B", "1234567890", "b@gmail.com");

displayContact();