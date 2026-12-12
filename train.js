/** TASK D

Ikkita parametra ega function tuzing, va functioning berilgan birinchi va ikkinchi parametr qiymatlari o'zaro to'liq mos kelsa true qiymat qaytarsin.

Masalan: checkContent("mitgroup", "gmtiprou") return true
  function checkContent(string1, string2) {
	const sortedString1 = string1.split('').sort().join('')
	// console.log(sortedString1)
	const sortedString2 = string2.split('').sort().join('')
	// console.log(sortedString2)
	if (sortedString1 === sortedString2) return true
	else return false
}

const checking = checkContent('mitgroup', 'gmtiprou')
console.log(checking */

/**TASK-C

Shop nomli class tuzing, va bu class 3 xill parametr qabul qilsin.
Hamda classning quyidagdek 3'ta metodi bo'lsin:

1) qoldiq
2) sotish
3) qabul

Har bir metod ishga tushgan vaqtda log qilinsin

MASALAN:
const shop = new Shop(4, 5, 2)

shop.qoldiq();
natija qaytishi kerak: Hozir 20: 40'da 4'ta non, 5'ta lag'mon va 2'ta cola mavjud

shop.sotish("non", 3); & shop.qabul("cola", 4); & shop.qoldiq();
Natija qaytishi kerak: Hozir 20:50da 1ta non, 5ta lag'mon va 6ta cola mavjud! */

const e = require("express");
const moment = require("moment");
// const now = moment().format("HH:mm");
class Shop  {
    constructor(non, lagman, cola) {
        this.non = non;
        this.lagman = lagman;
        this.cola = cola;
    }

    qoldiq() {
        const now = moment().format("HH:mm");
        console.log(`Hozir ${now}da ${this.non}ta non, ${this.lagman}ta lag'mon va ${this.cola}ta cola mavjud`);

    }

    sotish(food, amount) {
        if (food === "non") {
            if (this.non >= amount) {
                this.non -= amount;
                this.qoldiq();
            } else {
                console.log("Non yetarli emas");
            }
        } else if (food === "lagman") {
            if (this.lagman >= amount) {
                this.lagman -= amount;
                this.qoldiq();
            } else {
                console.log("Lag'mon yetarli emas");
            }
        } else if (food === "cola") {
            if (this.cola >= amount) {
                this.cola -= amount;
                this.qoldiq();
            } else {
                console.log("Cola yetarli emas");
            }
        } else {
            console.log("Bunday ovqat mavjud emas");
        }

    }

    qabul(food, amount) {
        if (food === "non"){
            this.non += amount;
            this.qoldiq();
        } else if (food === "lagman"){
            this.lagman += amount;
            this.qoldiq();
        } else if (food === "cola"){
            this.cola += amount;
            this.qoldiq();
        }else {
            console.log("Bunday ovqat sotib olinmaydi");
        }
      }
    }
console.log(countNumbers("e3ng4in1e34er"));

const chop1 = new Shop(3, 4, 3);
chop1.qoldiq();
chop1.sotish("cola",2);
chop1.sotish("non", 2);
chop1.qabul("cola", 12);
chop1.qabul("non", 5);
chop1.sotish("cola", 66);
chop1.qabul("shashlik", 5);
chop1.sotish("manti", 4);
chop1.sotish("olma", 4);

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
