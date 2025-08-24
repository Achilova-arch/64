const btn = document.getElementById("btn")
const input = document.getElementById("input")
const ul = document.getElementById("ul")
let malumot;

btn.addEventListener("click", () => {
    if (input.value.trim().length < 1) {
        alert("Ism kiriting");
    } else {
        fetch(`https://api.nationalize.io/?name=${input.value}`)
            .then(res => res.json())
            .then(data => {

                console.log(data)
                chizish(data)
            })
    }
})
function chizish(malumot) {
    ul.innerHTML = "";
    malumot.country.map(d => {
        const li = document.createElement("li");
        li.innerHTML = `
            <img src="https://flagcdn.com/16x12/${d.country_id.toLowerCase()}.png" alt="fdss"> ${d.country_id}:
 ${d.probability * 100} % `;
        ul.appendChild(li);
    });
}