const num = Number(prompt('Введите число'));
const result = [];
for (i = num; i >= 0; i -= 1) {
    result.push(num - i);
}
console.log(result)