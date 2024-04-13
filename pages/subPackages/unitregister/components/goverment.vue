
<template>
	<view class="fww-house-info-view">
		<view class="fww-forms">
			<uni-forms ref="form" :modelValue="formData">
				<uni-card title="单位基本信息">
					<uni-forms-item name="xzqhxh">
						<pick-regions @getRegion="handleGetRegion">
							<fww-input label="行政区划:" v-model="regionName" type="textarea" autoHeight placeholder="点击选择省市区" placeholderStyle="font-size:14px" disabled></fww-input>
						</pick-regions>
					</uni-forms-item>
					<uni-forms-item name="dwqch"><fww-input label="单位全称:" v-model="formData.dwqch" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="zjhm"><fww-input maxlength="18" label="统一社会信用代码:" v-model="formData.zjhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="sshy"><fww-input label="所属行业:" v-model="formData.sshy" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="lxxxdz"><fww-input label="通讯地址:" v-model="formData.lxxxdz" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="yzbm"><fww-input label="邮政编码:" v-model="formData.yzbm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="yddhhm"><fww-input label="单位联系电话:" v-model="formData.yddhhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="khyh"><fww-input label="开户银行名称:"  v-model="formData.khyh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="yhzh"><fww-input label="开户银行卡号:" v-model="formData.yhzh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="zhlb"><fww-input label="账户类别:" v-model="formData.zhlb" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
				</uni-card>
				<uni-card title="法定代表人信息">
					<uni-forms-item name="fddbrqc"><fww-input disabled label="法定代表人姓名:" v-model="formData.fddbrqc" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrzjlb"><fww-input disabled label="法定代表人证件类别:" v-model="formData.fddbrzjlb" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrzjhm"><fww-input disabled maxlength="18" label="法定代表人证件号码:" v-model="formData.fddbrzjhm" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrlxdh"><fww-input disabled maxlength="11" label="法定代表人联系电话:" v-model="formData.fddbrlxdh" type="textarea" autoHeight placeholder="请输入" placeholderStyle="font-size:14px"></fww-input></uni-forms-item>
				</uni-card>
				<uni-card title="总负责人信息">
					<uni-forms-item name="fzrqc"><fww-input label="总负责人姓名:" v-model="formData.fzrqc" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="fzrzjlb">
						<fww-select label="总负责人证件类别" v-model="formData.fzrzjlb" :items="zjitems"></fww-select>
					</uni-forms-item>
					<template v-if="formData.fzrzjlb=='居民身份证'">
						<uni-forms-item name="fzrzjhm">
							<fww-input maxlength="18" label="总负责人证件号码:" type="textarea" autoHeight v-model="formData.fzrzjhm" placeholder="请输入"></fww-input>
						</uni-forms-item>
					</template>
					<template v-else>
						<uni-forms-item name="fzrzjhm1">
							<fww-input  label="总负责人证件号码:" type="textarea" autoHeight v-model="formData.fzrzjhm" placeholder="请输入"></fww-input>
						</uni-forms-item>
					</template>
				</uni-card>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	import pickRegions from '../../components/pick-regions/pick-regions.vue'
	export default{
		components:{ pickRegions },
		data(){
			return{
				grInfo:null,
				region:[],
				formData: {
					xzqhxh:'',
					dwqch: '',
					zjlb: '统一社会信用代码',
					zjhm: '',
					yyzz: '',
					sshy: '',
					lxxxdz: '',
					yzbm:'',
					khyh:'',
					yhzh:'',
					zhlb:'',
					fddbrqc: '',
					fddbrzjlb: '居民身份证',
					fddbrzjhm: '',
					fddbrlxdh:'',
					fzrqc: '',
					fzrzjlb: '居民身份证',
					fzrzjhm: ''
				},
				zjitems:[]
			}
		},
		computed: {
			regionName() {
				// 转为字符串
				console.log(23, this.region);
				return this.region.map(item => item.dickey).join(' ');
			}
		},
		onReady() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				this.formData.fddbrqc = this.grInfo.grqch
				this.formData.fddbrzjlb = this.grInfo.zjlb
				this.formData.fddbrzjhm = this.grInfo.zjhm
				this.formData.fddbrlxdh = this.grInfo.yddhhm
				// this.formData.khyh = this.grInfo.khyh
				// this.formData.yhzh = this.grInfo.yhzh
			}
			console.log(this.grInfo)
			this.$refs.form.setRules({
				xzqhxh: this.$util.rules({
					label: '行政区划',
					rules: ['required']
				}),
				dwqch: this.$util.rules({
					label: '单位全称',
					rules: ['required']
				}),
				zjhm: this.$util.rules({
					label: '统一社会信用代码',
					rules: ['required', 'length:18']
				}),
				sshy: this.$util.rules({
					label: '所属行业',
					rules: ['required']
				}),
				lxxxdz: this.$util.rules({
					label: '通讯地址',
					rules: ['required']
				}),
				yzbm: this.$util.rules({
					label: '邮政编码',
					rules: ['required']
				}),
				yddhhm: this.$util.rules({
					label: '单位联系电话',
					rules: ['required']
				}),
				khyh: this.$util.rules({
					label: '开户银行',
					rules: ['required']
				}),
				yhzh: this.$util.rules({
					label: '银行账号',
					rules: ['required']
				}),
				zhlb: this.$util.rules({
					label: '账户类别',
					rules: ['required']
				}),
				fddbrqc: this.$util.rules({
					label: '法定代表人姓名',
					rules: ['required']
				}),
				fddbrzjlb: this.$util.rules({
					label: '法定代表人证件类别',
					rules: ['required']
				}),
				fddbrzjhm: this.$util.rules({
					label: '法定代表人证件号码',
					rules: ['required']
				}),
				fddbrlxdh: this.$util.rules({
					label: '法定代表人联系电话',
					rules: ['required', 'length:11', 'phoneRules']
				}),
				fzrqc: this.$util.rules({
					label: '总负责人姓名',
					rules: ['required']
				}),
				fzrzjlb: this.$util.rules({
					label: '总负责人证件类别',
					rules: ['required']
				}),
				fzrzjhm: this.$util.rules({
					label: '总负责人证件号码',
					rules: ['length:18||15', 'idRules']
				}),
				fzrzjhm1: this.$util.rules({
					label: '总负责人证件号码',
					rules: ['required']
				}),
			});
		},
		async created() {
			if (this.$store.getters['moduleLogin/getTempSelectList']) {
				this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
			} else {
				await this.$http.get('/dictionary/bzzdzAll').then(async res => {
					let tempSelectList = {}
					res.forEach(val => {
						if (val.sfyx === '有效') {
							if (tempSelectList[val.zddm]) {
								tempSelectList[val.zddm].push(val)
							} else {
								tempSelectList[val.zddm] = [];
								tempSelectList[val.zddm].push(val);
							}
			
						}
					})
					this.zjitems = tempSelectList.jyzzjmc
				})
			}
			if (this.zjitems) {
				let copyData = [];
				this.zjitems.forEach((v, m) => {
					copyData.push({
						value: v.zdz,
						text: v.zdz
					});
				});
				this.zjitems = copyData;
				this.formData.fzrzjlb = this.zjitems[0].value;
			}
			console.log(415552,this.zjitems)
		},
		methods:{
			// 获取选择的地区
			handleGetRegion(region) {
				console.log(12, region);
				if (String(region[2].dicvalue).length == 6) {
					this.formData.xzqhxh = region[2].dicvalue;
				}
				this.region = region;
			},
			validate(){
				return new Promise((resolve,reject)=>{
					this.$refs.form.validate().then(res=>{
						resolve(1)
					}).catch(err=>{
						resolve(0)
					})
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.fww-house-info-view{
		.fww-forms{
			.item{
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
				justify-content: space-around;
				align-items: center;
				.title{
					// width: 20%;
					// text-align: center;
					padding-left: 5px;
					box-sizing: border-box;
					color: #666;
					font-size: 16px;
					font-weight: bold;
					letter-spacing: 1px;
					line-height: 30px;
					min-width: 80px;
					text-align: justify;
					-ms-text-align-last: justify;
					-o-text-align-last: justify;
					-moz-text-align-last: justify;
					-webkit-text-align-last: justify;
					text-align-last: justify;
					padding-right: 2px;
					margin-right: 10px;
					&.is-textarea-label {
						min-height: 27px;
						display: flex;
						justify-content: center;
						align-items: center;
					}
				}
				.input{
					width: 80%;
				}
			}
		}
	}
</style>