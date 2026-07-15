//3.โจทย์ กำหนดให้ array ของยอดขายประจำวันดังนี้ : let dailysales: number[]= [15000,5500,4200,8900,7300,9600,12500];ให้นักศึกษาเขียนโปรแกรม type scrip เพื่อนทำงานต่อไปนี้ ใช้คำสั่งลูปเพื่อวนอ่านค่าใน Array dailysale นับจำนวนค่าเฉลี่ย (Average )ของยอดขายทั้งหมดจาก 7 วัน (ผลรวมองยอดขายทั้งหมด หารด้วย จำนวนสมาชิกใน)

let dailySales: number[] = [15000, 5500, 4200, 8900, 7300, 9600, 12500];

let total = 0;
let excellent = 0;

for (let i = 0; i < dailySales.length; i++) {
    total += dailySales[i];

    if (dailySales[i] >= 10000) {
        excellent++;
    }
}
let average = total / dailySales.length;

console.log("ยอดขายแต่ละวันในสัปดาห์นี้:", dailySales);
console.log("จำนวนวันที่มียอดขายดีเยี่ยม:", excellent, "วัน");
console.log("ยอดขายเฉลี่ยในสัปดาห์นี้:", average, "บาท");