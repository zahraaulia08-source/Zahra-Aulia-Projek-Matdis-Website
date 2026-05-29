function ubahInputKeArray(input) {
  return input
    .split(",")
    .map(item => item.trim())
    .filter(item => item !== "");
}

function hapusDuplikat(array) {
  return [...new Set(array)];
}

function formatHimpunan(array) {
  if (array.length === 0) {
    return "{ }";
  }

  return "{ " + array.join(", ") + " }";
}

function hitungSelisih(operasi) {
  const inputA = document.getElementById("himpunanA").value;
  const inputB = document.getElementById("himpunanB").value;

  let himpunanA = ubahInputKeArray(inputA);
  let himpunanB = ubahInputKeArray(inputB);

  himpunanA = hapusDuplikat(himpunanA);
  himpunanB = hapusDuplikat(himpunanB);

  if (himpunanA.length === 0 || himpunanB.length === 0) {
    document.getElementById("hasil").innerHTML =
      "Silakan isi himpunan A dan himpunan B terlebih dahulu.";

    document.getElementById("pembahasan").innerHTML =
      "Pembahasan belum dapat ditampilkan karena data himpunan belum lengkap.";

    return;
  }

  let hasil = [];
  let pembahasan = "";

  if (operasi === "A-B") {
    hasil = himpunanA.filter(anggota => !himpunanB.includes(anggota));

    document.getElementById("hasil").innerHTML =
      "A - B = " + formatHimpunan(hasil);

    pembahasan += `<p>Himpunan A = ${formatHimpunan(himpunanA)}</p>`;
    pembahasan += `<p>Himpunan B = ${formatHimpunan(himpunanB)}</p>`;
    pembahasan += `<p>Untuk mencari <strong>A - B</strong>, kita mengambil anggota yang ada di A tetapi tidak ada di B.</p>`;

    himpunanA.forEach(anggota => {
      if (!himpunanB.includes(anggota)) {
        pembahasan += `<p>Anggota ${anggota} ada di A dan tidak ada di B, maka masuk ke hasil.</p>`;
      } else {
        pembahasan += `<p>Anggota ${anggota} ada di A, tetapi juga ada di B, maka tidak masuk ke hasil.</p>`;
      }
    });

    pembahasan += `<p><strong>Jadi, A - B = ${formatHimpunan(hasil)}</strong></p>`;

    tampilkanVisualisasi(himpunanA, himpunanB, hasil, "A-B");

  } else if (operasi === "B-A") {
    hasil = himpunanB.filter(anggota => !himpunanA.includes(anggota));

    document.getElementById("hasil").innerHTML =
      "B - A = " + formatHimpunan(hasil);

    pembahasan += `<p>Himpunan A = ${formatHimpunan(himpunanA)}</p>`;
    pembahasan += `<p>Himpunan B = ${formatHimpunan(himpunanB)}</p>`;
    pembahasan += `<p>Untuk mencari <strong>B - A</strong>, kita mengambil anggota yang ada di B tetapi tidak ada di A.</p>`;

    himpunanB.forEach(anggota => {
      if (!himpunanA.includes(anggota)) {
        pembahasan += `<p>Anggota ${anggota} ada di B dan tidak ada di A, maka masuk ke hasil.</p>`;
      } else {
        pembahasan += `<p>Anggota ${anggota} ada di B, tetapi juga ada di A, maka tidak masuk ke hasil.</p>`;
      }
    });

    pembahasan += `<p><strong>Jadi, B - A = ${formatHimpunan(hasil)}</strong></p>`;

    tampilkanVisualisasi(himpunanA, himpunanB, hasil, "B-A");
  }

  document.getElementById("pembahasan").innerHTML = pembahasan;
}

function tampilkanVisualisasi(himpunanA, himpunanB, hasil, operasi) {
  const circleA = document.getElementById("circleA");
  const circleB = document.getElementById("circleB");
  const areaA = document.getElementById("areaA");
  const areaB = document.getElementById("areaB");

  circleA.classList.remove("highlight-a");
  circleB.classList.remove("highlight-b");

  areaA.innerHTML = "";
  areaB.innerHTML = "";

  if (operasi === "A-B") {
    circleA.classList.add("highlight-a");
    areaA.innerHTML = "Hasil: " + formatHimpunan(hasil);
    areaB.innerHTML = "B";
  } else if (operasi === "B-A") {
    circleB.classList.add("highlight-b");
    areaA.innerHTML = "A";
    areaB.innerHTML = "Hasil: " + formatHimpunan(hasil);
  }
}

function resetForm() {
  document.getElementById("himpunanA").value = "";
  document.getElementById("himpunanB").value = "";

  document.getElementById("hasil").innerHTML =
    "Hasil akan muncul di sini.";

  document.getElementById("pembahasan").innerHTML =
    "Pembahasan akan muncul setelah kamu menekan tombol hitung.";

  document.getElementById("areaA").innerHTML = "";
  document.getElementById("areaB").innerHTML = "";

  document.getElementById("circleA").classList.remove("highlight-a");
  document.getElementById("circleB").classList.remove("highlight-b");
}