let arr = [4, 2, 7, 2, 8, 4, 9, 2, 7];

let myarr=[]

for(let i=0;i<arr.length;i++){
    for(let j=i+1;j<arr.length;j++){
        if(arr[i]==arr[j]){
            if(!myarr.includes(arr[i])){
                myarr.push(arr[i])
            }
        }
    }
}


for(let i=0;i<myarr.length;i++){
    console.log(myarr[i]);
    
}
