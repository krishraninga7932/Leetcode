let arr = [1, 2, 4, 5, 6];

for(let i=1;i<=arr.length+1;i++){
    let found=false
    for(let j=0;j<arr.length;j++){
        if(arr[j]==i){
            found=true
            break
        }
    }

    if(found==false){
        console.log(i);
        break
    }
}