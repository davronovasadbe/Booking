// ===== 1️⃣ Elementlarni olish =====
const nameInput = document.getElementById("name");
const dateInput = document.getElementById("date");
const timeInput = document.getElementById("time");
const peopleInput = document.getElementById("people");

const bookBtn = document.getElementById("bookBtn");
const bookingList = document.getElementById("bookingList");
const error = document.getElementById("error");

// ===== 2️⃣ LocalStorage dan bookinglarni olish yoki bo'sh array =====
let bookings = JSON.parse(localStorage.getItem("bookings")) || [];

// ===== 3️⃣ Sahifa ochilganda bookinglarni chiqarish =====
showBookings();

// ===== 4️⃣ Booking qo'shish tugmasi =====
bookBtn.addEventListener("click", function () {
  // Errorni tozalash
  error.textContent = "";

  // Input qiymatlarini olish
  const name = nameInput.value.trim();
  const date = dateInput.value;
  const time = timeInput.value;
  const people = Number(peopleInput.value);

  // ===== 4.1 Validation =====
  if (!name || !date || !time || !people) {
    error.textContent = "Fill all fields";
    return;
  }

  // ===== 4.2 Sana tekshirish =====
  const selectedDate = new Date(date);
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0); // faqat sana bilan solishtirish

  if (isNaN(selectedDate.getTime())) {
    error.textContent = "Please enter a valid date";
    return;
  }

  if (selectedDate < todayDate) {
    error.textContent = "Date cannot be in the past";
    return;
  }

  // ===== 4.3 Odamlar soni 1–10 =====
  if (people < 1 || people > 10) {
    error.textContent = "People must be between 1 and 10";
    return;
  }

  // ===== 5️⃣ Booking object yaratish =====
  const booking = { name, date, time, people };

  // ===== 6️⃣ Array boshiga qo‘shish (latest yuqorida) =====
  bookings.unshift(booking);

  // ===== 7️⃣ LocalStorage saqlash =====
  localStorage.setItem("bookings", JSON.stringify(bookings));

  // ===== 8️⃣ Inputlarni tozalash =====
  nameInput.value = "";
  dateInput.value = "";
  timeInput.value = "";
  peopleInput.value = "";

  // ===== 9️⃣ Bookinglarni qayta chiqarish =====
  showBookings();
});

// ===== 5️⃣ Bookinglarni chiqarish funksiyasi =====
function showBookings() {
  bookingList.innerHTML = ""; // avval tozalash

  bookings.forEach(function (b, index) {
    const li = document.createElement("li");
    li.className = "booking";

    li.innerHTML = `
      <div>
        <strong>${b.name}</strong><br>
        ${b.date} - ${b.time}<br>
        People: ${b.people}
      </div>
      <button class="delete">Cancel</button>
    `;

    // ===== Delete tugmasi ishlashi =====
    li.querySelector(".delete").addEventListener("click", function () {
      bookings.splice(index, 1);
      localStorage.setItem("bookings", JSON.stringify(bookings));
      showBookings();
    });

    bookingList.appendChild(li);
  });
}
