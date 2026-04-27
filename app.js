function sum(a, b, c=0) {
    if (a > b && a > c)
        return a
    else if (b > a && b > c)
        return b
    else return c
}
// console.log(sum(1, 2))
