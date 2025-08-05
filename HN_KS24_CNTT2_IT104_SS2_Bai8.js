function displayUserInfo(user) {
    const name = user.name;
    const age = user.age;
    const city = user.location.city;
    const country = user.location.country;

    const email = user.contact?.email ?? 'unknown';
    const phone = user.contact?.phone ?? 'unknown';
    const title = user.job?.title ?? 'unknown';
    const company = user.job?.company ?? 'unknown';

    return `${name} is ${age} years old, lives in ${city}, ${country}, works as ${title} at ${company}, and can be contacted via ${email} or ${phone}.`;
}

console.log(displayUserInfo({
    name: "Jhon",
    age: 25,
    location: {
        city: "Hanoi",
        country: "Vietnam"
    },
    contact: {
        email: "john@example.com",
        phone: "0123456789"
    },
    job: {
        title: "Developer",
        company: "Tech corp"
    }
}));

console.log(displayUserInfo({
    name: "Anna",
    age: 30,
    location: { city: "Da Nang", country: "Vietnam" }
  }));

