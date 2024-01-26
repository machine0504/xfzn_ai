function rulesFn(name,label){
	let nameStr = name.split(':')[0];
	switch (nameStr){
		case 'length':
			return length(name,label);
			break;
		case 'minLength':
			return minLength(name,label);
			break;
		case 'maxLength':
			return maxLength(name,label);
			break;
		case 'idRules':
			return idRules(name,label);
			break;
		case 'phoneRules':
			return phoneRules(name,label);
			break;
		case 'emailRules':
			return emailRules(name,label);
			break;
		case 'pasRules':
			return pasRules(name,label);
			break;
		case 'numRules':
			return numRules(name,label);
			break;
		case 'zysRules':
			return zysRules(name,label);
			break;
		default:
			
	}
}
//必填
function required(label){
	return {
		required: true,
		errorMessage: `${label}为必填项!`,
	}
}
//长度
//示例1：length:18 长度18位 
//示例2：length:15||18 长度15或18位 
//示例3：length:15,18 长度15-18位
function length(name,label){
	let val = name.split(':')[1];
	let andArr = val.split(',');
	let orArr = val.split('||');
	let isAnd = val.indexOf(',')!=-1;
	let isOr = val.indexOf('||')!=-1;
	return {
		validateFunction:function(rule,value,data,callback){
			if(isAnd||isOr){
				if(isAnd){
					if(value.length>=+andArr[0]&&value.length<=+andArr[1]){
						return true;
					}else{
						callback(`${label}长度应为${andArr[0]}-${andArr[1]}位`);
					}
				}else{
					if(orArr.indexOf(`${value.length}`)!=-1){
						return true;
					}else{
						callback(`${label}长度应为${orArr.join('或')}位`);
					}
				}
			}else{
				if(value.length===+val){
					return true;
				}else{
					callback(`${label}长度应为${val}位`);
				}
			}
		}
	}
}
//最小长度
function minLength(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(value.length>=+val){
				return true;
			}else{
				callback(`${label}长度最少应为${val}位`);
			}
		}
	}
}
//最大长度
function maxLength(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(value.length<=+val){
				return true;
			}else{
				callback(`${label}长度最多应为${val}位`);
			}
		}
	}
}
//身份证
function idRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/(^\d{15}$)|(^\d{17}([0-9]|X|x)$)/.test( value )){
				return true;
			}else{
				callback(`${label}格式不正确!`);
			}
		}
	}
}
//手机号
function phoneRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/^1[3456789]\d{9}$/.test( value )){
				return true;
			}else{
				callback(`${label}格式不正确!`);
			}
		}
	}
}
//邮箱
function emailRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/^\w{3,}(\.\w+)*@[A-z0-9]+(\.[A-z]{2,5}){1,2}$/.test( value )){
				return true;
			}else{
				callback(`${label}格式不正确!`);
			}
		}
	}
}
//密码
function pasRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/^(?![A-Za-z0-9]+$)(?![a-z0-9\W]+$)(?![A-Za-z\W]+$)(?![A-Z0-9\W]+$)[a-zA-Z0-9\W]{8,}$/.test(value)){
				return true;
			}else{
				callback(`密码由8位以上15位以下数字、大小写字母、特殊字符组成!`);
			}
		}
	}
}

//纯数字
function numRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/^[0-9]*$/.test(value)){
				return true;
			}else{
				callback(`${label}只能输入纯数字!`);
			}
		}
	}
}
//中文、英文、数字
function zysRules(name,label){
	let val = name.split(':')[1];
	return {
		validateFunction:function(rule,value,data,callback){
			if(/^[\u4E00-\u9FA5A-Za-z0-9]+$/.test(value)){
				return true;
			}else{
				callback(`${label}只能输入中文/英文/数字!`);
			}
		}
	}
}


/**
 * 校验规则
 * @param {Object} obj 
 * @param {String} obj.label label
 * @param {Array} obj.rules 校验的规则数组
 * @example {label:'身份证',rules:['required','length:15||18']}
 * @author 王小天
 */
const rules = (obj)=>{
	let returnObj = {
		label:obj.label,
		rules:[]
	};
	if(obj.rules.indexOf('required')!=-1){
		returnObj.rules.push(required(obj.label));
		obj.rules.splice(obj.rules.indexOf('required'),1);
	}
	obj.rules.forEach(name=>{
		returnObj.rules.push(rulesFn(name,obj.label));
	})
	return returnObj
}
export default {
	rules
}