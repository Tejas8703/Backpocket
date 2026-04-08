export function random(len:number){
    let options = "s4wer6f2d43e8rf9g2vc1d436se7rf5v2c1d3plkjjer524hyb"
    let length = options.length

    let ans = ""

    for(let i = 0;i<len; i++){
        ans += options[Math.floor(Math.random()*length)]
    }

    return ans;
}