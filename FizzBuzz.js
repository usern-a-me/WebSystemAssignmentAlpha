function fizzbuzz(n) {
    let Arr = new Array();
    for (let i = 1; i <= n; i++) {
        if (i % 15  == 0)
        {
            Arr.push('FizzBuzz');
        }
        else if (i % 5 == 0)
        {
            Arr.push('Buzz');
        }
        else if (i % 3 == 0)
        {
            Arr.push('Fizz');
        } else
        {
            Arr.push(i);
        }
    }
    return Arr;
}