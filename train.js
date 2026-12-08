// B-TASK:

// Shunday, function tuzingki, bu function yagona parametrga ega bo'lib
// string tarkibidagi sonlar miqdorini qaytarsin
// Masalan: countDigits("ad2a54y79wet0sfgb9")
// Yuqoridagi string tarkibida 7 dona raqam qatnashganligi uchun, natija 7 qaytadi

let count = 0
function countDigits(word) {
	for (let i = 0; i < word.length; i++) {
		if (word[i] === String(Number(word[i]))) {
			count++
		}
	}
	return count
}

console.log(countDigits('ad2a54y79wet0sfgb9'))

// A-TASK:

// Harf sifatida kiritilgan birinchi parametr,
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi

// let count = 0
// function countLetter(letter, word) {
// 	for (let i = 0; i < word.length; i++) {
// 		if (word[i] === letter) {
// 			count++
// 		}
// 	}
// 	return count
// }

// console.log(countLetter('e', 'engineer'))

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yahshi talaba boling", // 0-20
//   "togri boshliq tanlang va koproq hato qiling", // 20-30
//   "uzingizga ishlashingizni boshlang", // 30-40
//   "siz kuchli bolgan narsalarni qiling", // 40-50
//   "yoshlarga investitsiya qiling", // 50-60
//   "endi dam oling, foydasi yoq endi", // 60
// ];


// ASYNC Function ni organamiz

// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         resolve(list[5]);
//       }, 1000)
//     });
//   }
// }

//  call qismidaasync/await  .then va catch ni soddalashtirilgan varianti

// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
// }
// run();

/*. call qismida then / .catch metodlarini korib chiqdik

console.log("passed here 0");
maslahatBering(65)
  .then((data) => {
    console.log("javobi:", data);
  })
  .catch((err) => {
    console.log("ERROR:", err);
  });
console.log("passed here 1");
*/

// Callback function ni organamiz

// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//        callback(null, list[5]);
//     }, 5000);
//   }
// }

// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if(err) console.log('ERROR:', err);
//   else {
//     console.log('javob:', data);
//   }
// })
// console.log("passed here 1");

console.log("==============");

// maslahatBering("salom", (err, data) => {    // raqamsiz harm nom bilan
//   if(err) console.log('ERROR:', err);
//   else {
//     console.log('javob:', data);
//   }
// });

console.log("==============");

// maslahatBering(10, (err, data) => {
//   if(err) console.log('ERROR:', err);
//   console.log('javob:', data);
// })
