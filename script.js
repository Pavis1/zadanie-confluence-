const {By, Builder} = require('selenium-webdriver');
const assert = require("assert");

async function runTest(params) {
let driver = await new Builder().forBrowser('chrome').build();
     try{
await driver.get('file:///C:/Users/programowanie/Documents/TestowanieMW/18.03.2026/Sklep/index.html');


async function odznaczanie() {
    const opcje = await driver.findElements(By.css(".opcja"));

    for (let opcja of opcje) {
        const checkbox = await opcja.findElement(By.css("input[type='checkbox']"));

        if (await checkbox.isSelected()) {
            await checkbox.click();     }
    }
}



async function czyscenie(params) {
    await driver.findElement(By.id("ilosc1")).clear();
    await driver.findElement(By.id("ilosc2")).clear();
    await driver.findElement(By.id("ilosc3")).clear();
    await driver.findElement(By.id("ilosc4")).clear();
    await driver.findElement(By.id("ilosc5")).clear();
    await driver.findElement(By.id("ilosc6")).clear();
    await driver.findElement(By.id("ilosc7")).clear();
    await driver.findElement(By.id("ilosc8")).clear();
    await driver.findElement(By.id("ilosc9")).clear();
    
}






//Test 1

const opcje = await driver.findElements(By.css(".opcja"));

for (let opcja of opcje) {
    const checkbox = await opcja.findElement(By.css("input[type='checkbox']"));
    await checkbox.click();
}
await odznaczanie();

for (let opcja of opcje) {
    const checkbox = await opcja.findElement(By.css("input[type='checkbox']"));
    assert(!(await checkbox.isSelected()));
}

console.log("Funkcja odznaczanie() działa poprawnie!");




//Test 2 wartosci inputow
await czyscenie()
await driver.findElement(By.id("ilosc1")).sendKeys("1");
await driver.findElement(By.id("ilosc2")).sendKeys("2");
await driver.findElement(By.id("ilosc3")).sendKeys("3");
await driver.findElement(By.id("ilosc4")).sendKeys("4");
await driver.findElement(By.id("ilosc5")).sendKeys("5");
await driver.findElement(By.id("ilosc6")).sendKeys("6");
await driver.findElement(By.id("ilosc7")).sendKeys("7");
await driver.findElement(By.id("ilosc8")).sendKeys("8");
await driver.findElement(By.id("ilosc9")).sendKeys("9");

assert.strictEqual(await driver.findElement(By.id("ilosc1")).getAttribute("value"), "1");
assert.strictEqual(await driver.findElement(By.id("ilosc2")).getAttribute("value"), "2");
assert.strictEqual(await driver.findElement(By.id("ilosc3")).getAttribute("value"), "3");
assert.strictEqual(await driver.findElement(By.id("ilosc4")).getAttribute("value"), "4");
assert.strictEqual(await driver.findElement(By.id("ilosc5")).getAttribute("value"), "5");
assert.strictEqual(await driver.findElement(By.id("ilosc6")).getAttribute("value"), "6");
assert.strictEqual(await driver.findElement(By.id("ilosc7")).getAttribute("value"), "7");
assert.strictEqual(await driver.findElement(By.id("ilosc8")).getAttribute("value"), "8");
assert.strictEqual(await driver.findElement(By.id("ilosc9")).getAttribute("value"), "9");

//Test 3 przycisku
console.log("Test 3: Sprawdzenie przycisku");
await driver.findElement(By.id("przycisk")).click();
console.log("Pryzciks został kliknięty");

console.log("Wszystkie testy zakończone pomyślnie!");


} catch (e) {
    console.error("Błąd podczas testu:", e);
  } finally {
    
  }
    
}
runTest();