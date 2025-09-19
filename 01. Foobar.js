const isPrimeNumber = (number) => {
    let start = 2;
    // edge case for 1
    if (start > number) { 
        return false;
    }
    while (start < number) { 
        if (number % start == 0) { 
            return false;
        }
        start ++;
    }
    return true;
}

const fooBar = (maxLen) => {
    for (let i = maxLen; i > 0; i--) { 

        if (isPrimeNumber(i)) {
            continue;
        }
        else if (i % 3 == 0 && i % 5 == 0) {
           process.stdout.write('FooBar, ');

        } else if (i % 3 == 0) {
           process.stdout.write('Foo, ');

        } else if (i % 5 == 0) { 
           process.stdout.write('Bar, ');
        } else {
            if (i == 1) { 
                process.stdout.write(i.toString() );

            } else {
                process.stdout.write(i.toString() + ", ");
            }
        }
    }
    return "";

}


console.log(fooBar(100));
