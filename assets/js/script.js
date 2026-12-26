// 1. Ad, soyad və yaş
console.log("--- Tapşırıq 1 ---");
let ad = "Əli";
let soyad = "Məmmədov";
let yas = 20;
console.log("Ad:", ad);
console.log("Soyad:", soyad);
console.log("Yaş:", yas);

// 2. Cəm, fərq, hasil, nisbət
console.log("--- Tapşırıq 2 ---");
let a = 20;
let b = 5;
console.log("Cəm:", a + b);
console.log("Fərq:", a - b);
console.log("Hasil:", a * b);
if (b === 0) {
  console.log("0-a bölmək olmaz");
} else {
  console.log("Nisbət:", a / b);
}

// 3. Endirimli qiymət
console.log("--- Tapşırıq 3 ---");
let qiymet = 200;
let endirimFaizi = 15;
let yekunQiymet = qiymet - (qiymet * endirimFaizi) / 100;
console.log("Yekun qiymət:", yekunQiymet, "AZN");

// 4. Müsbət, mənfi və ya sıfır
console.log("--- Tapşırıq 4 ---");
let eded4 = -7;
if (eded4 > 0) {
  console.log(eded4, "müsbətdir");
} else if (eded4 < 0) {
  console.log(eded4, "mənfidir");
} else {
  console.log("Ədəd sıfırdır");
}

// 5. Tək və ya cüt
console.log("--- Tapşırıq 5 ---");
let eded5 = 13;
if (eded5 % 2 === 0) {
  console.log(eded5, "cütdür");
} else {
  console.log(eded5, "təkdir");
}

// 6. Üç ədəddən ən böyüyü
console.log("--- Tapşırıq 6 ---");
let x = 12;
let y = 45;
let z = 30;
let enBoyuk = x;
if (y > enBoyuk) {
  enBoyuk = y;
}
if (z > enBoyuk) {
  enBoyuk = z;
}
console.log("Ən böyük ədəd:", enBoyuk);

// 7. Tələbənin qiyməti
console.log("--- Tapşırıq 7 ---");
let bal = 85;
if (bal < 0 || bal > 100) {
  console.log("Bal 0 ilə 100 arasında olmalıdır");
} else if (bal >= 91) {
  console.log("Qiymət: A");
} else if (bal >= 81) {
  console.log("Qiymət: B");
} else if (bal >= 71) {
  console.log("Qiymət: C");
} else if (bal >= 61) {
  console.log("Qiymət: D");
} else if (bal >= 51) {
  console.log("Qiymət: E");
} else {
  console.log("Qiymət: F");
}

// 8. Həftənin günü (switch)
console.log("--- Tapşırıq 8 ---");
let gun = 3;
switch (gun) {
  case 1:
    console.log("Bazar ertəsi");
    break;
  case 2:
    console.log("Çərşənbə axşamı");
    break;
  case 3:
    console.log("Çərşənbə");
    break;
  case 4:
    console.log("Cümə axşamı");
    break;
  case 5:
    console.log("Cümə");
    break;
  case 6:
    console.log("Şənbə");
    break;
  case 7:
    console.log("Bazar");
    break;
  default:
    console.log("1 ilə 7 arasında rəqəm yazın");
}

// 9. 1-dən 100-ə qədər cüt ədədlər
console.log("--- Tapşırıq 9 ---");
for (let i = 1; i <= 100; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 10. 1-dən 100-ə qədər ədədlərin cəmi
console.log("--- Tapşırıq 10 ---");
let cem10 = 0;
for (let i = 1; i <= 100; i++) {
  cem10 += i;
}
console.log("Cəm:", cem10);

// 11. Faktorial
console.log("--- Tapşırıq 11 ---");
let eded11 = 5;
let faktorial = 1;
for (let i = 1; i <= eded11; i++) {
  faktorial *= i;
}
console.log(eded11 + "! =", faktorial);

// 12. Sadə ədəd
console.log("--- Tapşırıq 12 ---");
let eded12 = 17;
let sadedir = eded12 > 1; // 1 və ondan kiçik ədədlər sadə deyil
for (let i = 2; i < eded12; i++) {
  if (eded12 % i === 0) {
    sadedir = false;
    break;
  }
}
if (sadedir) {
  console.log(eded12, "sadə ədəddir");
} else {
  console.log(eded12, "sadə ədəd deyil");
}

// 13. Vurma cədvəli
console.log("--- Tapşırıq 13 ---");
for (let i = 1; i <= 10; i++) {
  for (let j = 1; j <= 10; j++) {
    console.log(`${i} x ${j} = ${i * j}`);
  }
}

// 14. Array-də ən böyük və ən kiçik ədəd
console.log("--- Tapşırıq 14 ---");
let ededler14 = [12, 5, 88, -3, 41];
let max = ededler14[0];
let min = ededler14[0];
for (let i = 1; i < ededler14.length; i++) {
  if (ededler14[i] > max) {
    max = ededler14[i];
  }
  if (ededler14[i] < min) {
    min = ededler14[i];
  }
}
console.log("Ən böyük:", max);
console.log("Ən kiçik:", min);

// 15. Ədədi orta
console.log("--- Tapşırıq 15 ---");
let ededler15 = [10, 20, 30, 40];
let cem15 = 0;
for (let i = 0; i < ededler15.length; i++) {
  cem15 += ededler15[i];
}
console.log("Ədədi orta:", cem15 / ededler15.length);

// 16. Təkrarlanan elementlər
console.log("--- Tapşırıq 16 ---");
let ededler16 = [1, 2, 3, 2, 4, 1, 5, 2];
let tekrarlananlar = [];
for (let i = 0; i < ededler16.length; i++) {
  for (let j = i + 1; j < ededler16.length; j++) {
    if (ededler16[i] === ededler16[j] && !tekrarlananlar.includes(ededler16[i])) {
      tekrarlananlar.push(ededler16[i]);
    }
  }
}
console.log("Təkrarlananlar:", tekrarlananlar);

// 17. Mənfi ədədləri ayrı array-ə əlavə etmək
console.log("--- Tapşırıq 17 ---");
let ededler17 = [4, -2, 7, -9, 0, -5];
let menfiler = [];
for (let i = 0; i < ededler17.length; i++) {
  if (ededler17[i] < 0) {
    menfiler.push(ededler17[i]);
  }
}
console.log("Mənfi ədədlər:", menfiler);

// 18. reverse() olmadan tərsinə düzmək
console.log("--- Tapşırıq 18 ---");
let ededler18 = [1, 2, 3, 4, 5];
let tersArray = [];
for (let i = ededler18.length - 1; i >= 0; i--) {
  tersArray.push(ededler18[i]);
}
console.log("Tərsinə:", tersArray);

// 19. İki ədədin cəmini qaytaran function
console.log("--- Tapşırıq 19 ---");
function topla(birinci, ikinci) {
  return birinci + ikinci;
}
console.log("Cəm:", topla(8, 12));

// 20. Saitlərin sayını qaytaran function
console.log("--- Tapşırıq 20 ---");
function saitSay(metn) {
  let saitler = "aeəiıoöuü";
  let kicikMetn = metn.toLocaleLowerCase("az"); // I -> ı, İ -> i
  let say = 0;
  for (let i = 0; i < kicikMetn.length; i++) {
    if (saitler.includes(kicikMetn[i])) {
      say++;
    }
  }
  return say;
}
console.log("Saitlərin sayı:", saitSay("Azərbaycan"));

// 21. Palindrom yoxlayan function
console.log("--- Tapşırıq 21 ---");
function palindromdur(soz) {
  let kicikSoz = soz.toLocaleLowerCase("az");
  let tersSoz = "";
  for (let i = kicikSoz.length - 1; i >= 0; i--) {
    tersSoz += kicikSoz[i];
  }
  return kicikSoz === tersSoz;
}
console.log("Ana:", palindromdur("Ana"));
console.log("Kitab:", palindromdur("Kitab"));

// 22. Yalnız cüt ədədləri qaytaran function
console.log("--- Tapşırıq 22 ---");
function cutEdedler(array) {
  let cutler = [];
  for (let i = 0; i < array.length; i++) {
    if (array[i] % 2 === 0) {
      cutler.push(array[i]);
    }
  }
  return cutler;
}
console.log("Cüt ədədlər:", cutEdedler([1, 2, 3, 4, 5, 6]));
