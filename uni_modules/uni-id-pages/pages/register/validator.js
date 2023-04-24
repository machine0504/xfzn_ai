import passwordMod from '@/uni_modules/uni-id-pages/common/password.js'
export default {
	"grqch": {
		"rules": [{
				required: true,
				errorMessage: '姓名不能为空',
			},
			{
				minLength: 2,
				maxLength: 5,
				errorMessage: '用户名长度在 {minLength} 到 {maxLength} 个字符',
			}
		],
		"label": "姓名"
	},
	"zjhm": {
		"rules": [{
				required: true,
				errorMessage: '证件号码不能为空',
			},{
				validateFunction: (rule, value, data, callback)=> {
						const idRegEx = /^\d{6}(19\d{2}|20\d{2})(0[1-9]|1[0-2])(0[1-9]|[12][0-9]|3[01])\d{3}(\d|X|x)$/;
						  if (!idRegEx.test(value)) {
							return false;
						  }
						const provinceCodes = [
							'11', '12', '13', '14', '15',
							'21', '22', '23',
							'31', '32', '33', '34', '35', '36', '37',
							'41', '42', '43', '44', '45', '46',
							'50', '51', '52', '53', '54',
							'61', '62', '63', '64', '65',
							'71',
							'81', '82',
							'91'
						  ];
						  const provinceCode = value.substring(0, 2);
						  if (provinceCodes.indexOf(provinceCode) === -1) {
							callback('证件号码格式不正确!')
						  }

						  const birthDate = value.substring(6, 14);
						  const yyyy = parseInt(birthDate.substring(0, 4), 10);
						  const mm = parseInt(birthDate.substring(4, 6), 10);
						  const dd = parseInt(birthDate.substring(6, 8), 10);
						  const date = new Date(yyyy, mm - 1, dd);

						  if (date.getFullYear() !== yyyy || date.getMonth() + 1 !== mm || date.getDate() !== dd) {
							callback('证件号码格式不正确!')
						  }

						  const lastChar = value[17];
						  const valueWithoutLastChar = value.substring(0, 17);
						  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
						  const validationCodes = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];

						  let sum = 0;
						  for (let i = 0; i < 17; i++) {
							sum += parseInt(valueWithoutLastChar[i], 10) * weights[i];
						  }

						  const calculatedValidationCode = validationCodes[sum % 11];
						  return lastChar.toUpperCase() === calculatedValidationCode;
				}
			}
		],
		"label": "证件号码"
	},
	"lxdh":{
		"rules":[{
			required: true,
			errorMessage: '电话号码不能为空',
		},{
			validateFunction: (rule, value, data, callback)=> {
				let reg_tel = /^(13[0-9]|14[01456879]|15[0-35-9]|16[2567]|17[0-8]|18[0-9]|19[0-35-9])\d{8}$/
				if(reg_tel.test(value)){
					return true
				}else{
					callback('电话号码格式不正确')
				}
			}
		}]
	},
	...passwordMod.getPwdRules()
}
