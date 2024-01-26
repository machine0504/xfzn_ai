
/**
 * 算术 防止丢失精度
 * @author 王小天
 * @param {String} operator 运算符号 + - * / 四种
 * @param {Array} args 运算参数 至少2个
 */
const arith = (operator,...args)=>{
	if(args.length>1){
		let maxNum = 1;
		args.forEach(val=>{
			if((val+'').indexOf('.')!=-1){
				let len = ((((val+'').split('.'))[1]+'').split('')).length;
				maxNum = 	maxNum>len?maxNum:len;
			}
		})
		let returnNum;
		args.forEach((val,index)=>{
			if(index===0){
				returnNum = val;
			}else{
				if(operator==='+'){
					returnNum = ((returnNum*(Math.pow(10,maxNum))) + (val*(Math.pow(10,maxNum))))/(Math.pow(10,maxNum));
				}else if(operator==='-'){
					returnNum = ((returnNum*(Math.pow(10,maxNum))) - (val*(Math.pow(10,maxNum))))/(Math.pow(10,maxNum));
				}else if(operator==='*'){
					returnNum = ((returnNum*(Math.pow(10,maxNum))) * (val*(Math.pow(10,maxNum))))/(Math.pow(10,maxNum+maxNum));
				}else if(operator==='/'){
					returnNum = (returnNum*(Math.pow(10,maxNum))) / (val*(Math.pow(10,maxNum)));
				}
			}	
		})
		return returnNum;
	} else {
		console.error(`参数不正确!`);
	}
}
export default {
	arith
}