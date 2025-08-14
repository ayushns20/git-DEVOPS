const person = {
  name: "Ayush Nath Singh",
  address: {
    line1: "123 MG Road",
    line2: "Biswan, Sitapur",
    state: "Uttar Pradesh",
    pin: "261201"
    school: "EGS"
    Fathers :"Arun"
  }
};

function formatAddress({ name, address }) {
  const parts = [
    `Name: ${name}`,
    "Address:",
    address.line1,
    address.line2,
    `${address.state} - ${address.pin}`
  ].filter(Boolean);
  return parts.join("\n");
}

console.log(formatAddress(person));