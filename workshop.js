

const flavorsObj = {}

let flavors = prompt("Enter Ice Cream Flavor");


const describeFlavors = (allFlavors) =>{
    const flavorsArray = allFlavors.split(',')
    console.log(flavorsArray, flavorsArray.length);

    for (let i = 0; i<flavorsArray.length; i++){
        if(flavorsArray[i] in flavorsObj) {
            flavorsObj[flavorsArray[i]] += 1
        } else {
            flavorsObj[flavorsArray[i]] = 1;
        }
    }

}

describeFlavors(flavors);
console.log(flavorsObj);






const obj = {test: 10, hello: false};

const arr = ['ok', 3,4,true, {more:20, ok:30}];

// console.log(obj[test]);
arr[4]['test']= 70;
console.log(arr[4].test);