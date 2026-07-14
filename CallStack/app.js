function one(){
    return 1;
}

function two(){
    return one()+ one();
}
function three(){
    let ans = two()+ three();
    console.log(ans)
    return ans;
}
three()