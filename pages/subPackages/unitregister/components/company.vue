<template>
	<view class="fww-house-info-view">
		<view class="fww-forms">
			<uni-forms ref="form" :modelValue="formData">
				<uni-card title="单位基本信息">
					<uni-forms-item name="xzqhxh">
						<pick-regions @getRegion="handleGetRegion">
							<fww-input label="单位注册所在省/市/区:" v-model="regionName" type="textarea" autoHeight placeholder="点击选择" disabled></fww-input>
						</pick-regions>
					</uni-forms-item>
					<uni-forms-item name="dwqch"><fww-input label="全称:" v-model="formData.dwqch" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="zjhm"><fww-input maxlength="18" label="统一社会信用代码:" v-model="formData.zjhm" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="zjyxqlx" required>
						<fww-select v-model="formData.zjyxqlx" :items="zjyxqlxArr"
							label="证件有效期类型:"></fww-select>
					</uni-forms-item>
					<uni-forms-item name="zjsxrq" required>
						<view class="custom-input-wrapper" @click="datetimeFn">
							<fww-input v-model="formData.zjsxrq" type="number" label="证件生效日期:"
								placeholder="点击选择" disabled></fww-input>
						</view>
					</uni-forms-item>
					<template v-if="formData.zjyxqlx=='0'">
						<uni-forms-item name="zjsxrq2" required>
							<view class="custom-input-wrapper" @click="datetimeFn1">
								<fww-input v-model="formData.zjsxrq2" type="number"
									placeholder="点击选择" label="证件失效日期:" disabled></fww-input>
							</view>
						</uni-forms-item>
					</template>
					<uni-forms-item name="qysh"><fww-input maxlength="18" label="纳税人识别号:" v-model="formData.qysh" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="sshy"><fww-input label="所属行业:" v-model="formData.sshy" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="lxxxdz"><fww-input label="通讯地址:" v-model="formData.lxxxdz" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="yx"><fww-input label="邮箱:" v-model="formData.yx" placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="wxh"><fww-input label="微信号:" v-model="formData.wxh"  placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="yzbm"><fww-input label="邮政编码:" v-model="formData.yzbm" placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="yddhhm"><fww-input label="联系电话:" v-model="formData.yddhhm" placeholder="请输入" type="number"></fww-input></uni-forms-item>
					<!-- <uni-forms-item name="zzzjqc"><fww-input label="资质证件全称:" v-model="formData.zzzjqc" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="zzzjhm"><fww-input label="资质证件号码:" v-model="formData.zzzjhm" type="textarea" autoHeight placeholder="请输入"></fww-input></uni-forms-item> -->
				</uni-card>
				<uni-card title="结算账户信息">
					<uni-forms-item name="khzhmc">
						<fww-select label="开户银行" v-model="formData.khzhmc" :items="khyhitems" @change="yhChange"></fww-select>
					</uni-forms-item>
					<template v-if="formData.khzhmc=='其他银行'">
						<uni-forms-item name="khyh">
							<fww-input label="总行名称:" v-model="formData.qtyh" placeholder="请输入关键词点击搜索" type="textarea" autoHeight suffixIcon="search" @iconClick="onClickZh"></fww-input>
						</uni-forms-item>
					</template>
					<uni-forms-item name="yhkxzqh">
						<pick-regions @getRegion="handleGetRegion_yh">
							<fww-input label="银行卡所在省/市/区:" v-model="regionName_yh" type="textarea" autoHeight placeholder="点击选择" disabled></fww-input>
						</pick-regions>
					</uni-forms-item>
					<uni-forms-item name="khyh"><fww-input @blur="inputFnContext" label="开户支行:" v-model="formData.khyh" placeholder="请输入关键词点击搜索" type="textarea" autoHeight suffixIcon="search" @iconClick="onClick"></fww-input></uni-forms-item>
					<uni-forms-item name="yhzh"><fww-input label="银行卡号:" v-model="formData.yhzh"  placeholder="请输入"></fww-input></uni-forms-item>
<!-- 					<uni-forms-item name="zhlb">
						<fww-select label="账户类别" v-model="formData.zhlb" :items="zhlbitems"></fww-select>
					</uni-forms-item> -->
				</uni-card>
				<uni-card title="法定代表人信息">
					<uni-forms-item name="fddbrqc"><fww-input disabled label="姓名:" v-model="formData.fddbrqc"  placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrzjlb"><fww-input disabled label="证件类别:" v-model="formData.fddbrzjlb" placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrzjhm"><fww-input disabled maxlength="18" label="证件号码:" v-model="formData.fddbrzjhm" placeholder="请输入"></fww-input></uni-forms-item>
					<uni-forms-item name="fddbrlxdh"><fww-input disabled maxlength="11" label="联系电话:" v-model="formData.fddbrlxdh" placeholder="请输入"></fww-input></uni-forms-item>
				</uni-card>
<!-- 				<uni-card title="总负责人信息">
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
				</uni-card> -->
			</uni-forms>
			<view class="mask" v-if="iconClickShow">
				<view class="mask-wrap">
					<view class="mask-btn">
						<button size="mini" @click="btnClick">重新搜索</button>
					</view>
					<view class="mask-content">
						<cus-selects placeholder="点击选择支行名称" :filterable='true' :searchType='1' :size="300" :closeSelect.sync='close' :data="selectList" v-model="value" @change='change' :clearable='true' :valueType="alias"></cus-selects>
					</view>
				</view>
			</view>
			<view class="mask" v-if="qticonClickShow">
				<view class="mask-wrap">
					<view class="mask-btn">
						<button size="mini" @click="qtbtnClick">重新搜索</button>
					</view>
					<view class="mask-content">
						<cus-selects placeholder="点击选择总行名称" :filterable='true' :searchType='1' :size="300" :closeSelect.sync='close' :data="qtselectList" v-model="value" @change='changeQt' :clearable='true' :valueType="alias"></cus-selects>
					</view>
				</view>
			</view>
			<view v-show="datetimeShow">
				<uni-datetime-picker ref="datetime" type="date" :clear-icon="false" v-model="formData.zjsxrq" @change="maskClick" @maskClick="maskFn"/>
			</view>
			<view v-show="datetimeShow1">
				<uni-datetime-picker ref="datetimenew" type="date" :clear-icon="false" v-model="formData.zjsxrq2" @change="maskClick1" @maskClick="maskFn1"/>
			</view>
		</view>
	</view>
</template>

<script>
import pickRegions from '../../components/pick-regions/pick-regions.vue'
import cusSelects from '@/components/cus-selects-fan/cus-selects-fan.vue'
export default {
	components:{ pickRegions,cusSelects },
	data() {
		return {
			datetimeShow:false,
			datetimeShow1:false,
			grInfo: null,
			region:[],
			region_yh:[],
			formData: {
				xzqhxh:'',
				yhkxzqh:'',
				dwqch: '',
				zjmc: '统一社会信用代码',
				zjhm: '',
				qysh:'',
				sshy:'',
				lxxxdz:'',
				yzbm:'',
				yx:'',
				wxh:'',
				yddhhm:'',
				zzzjqc:'',
				zzzjhm:'',
				//
				khzhmc:'',//开户总行，数据库无此字段
				khzhxh:'',
				qtyh:'',
				//
				khyh:'',
				yhzh:'',
				zhlb:'对公账户',
				fddbrqc: '',
				fddbrzjlb: '居民身份证',
				fddbrzjhm: '',
				fddbrlxdh: '',
				zjyxqlx:'1',
				zjsxrq:'',
				zjsxrq2:'',
				fzrqc: '',
				fzrzjlb: '居民身份证',
				fzrzjhm: '',
				fzrlxdh:''
			},
			zjitems:[],
			khyhitems:[],
			zhlbitems:[
				{value:'对公账户',text:'对公账户',},
				{value:'法人账户',text:'法人账户',}
			],
			zjyxqlxArr: [
				{
					value: "0",
					text: "非长期有效"
				},{
					value: "1",
					text: "长期有效"
				},
			],
			//
			  value:'',
			  selectList:[ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
			  ],
			  qtselectList:[ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
			  ],
			  alias:{ //别名来代指一下
				label:'zdz',
				value:'xh'
			  },
			close:false,
			iconClickShow:false,
			qticonClickShow:false,
		};
	},
	computed: {
		regionName() {
			// 转为字符串
			console.log(23, this.region);
			return this.region.map(item => item.dickey).join(' ');
		},
		regionName_yh() {
			// 转为字符串
			console.log(23, this.region_yh);
			return this.region_yh.map(item => item.dickey).join(' ');
		}
	},
	async created() {
		//企查查接口
		// await this.$http.post('/zt/dw/queryOrgByOther',{
		// 	dwbs:'成都弗里得科技有限公司'
		// }).then(res=>{
		// 	console.log(res)
		// })
		if (this.$store.getters['moduleLogin/getTempSelectList']) {
			this.khyhitems = this.$store.getters['moduleLogin/getTempSelectList'].khyh;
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
				this.khyhitems = tempSelectList.khyh
				console.log(51256,this.khyhitems)
				console.log(51256,tempSelectList)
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
		if (this.khyhitems) {
			let copyData = [];
			this.khyhitems.forEach((v, m) => {
				copyData.push({
					value: v.zdz,
					text: v.zdz,
					xh:v.xh
				});
			});
			this.khyhitems = copyData;
			this.formData.khzhmc = this.khyhitems[0].value;
			this.formData.khzhxh = this.khyhitems[0].xh;
		}
		// await this.$http.post('/zt/bank/list/zh',{
		// 	bankName:this.formData.khzhmc,
		// 	fjxh:this.formData.khzhxh,
		// 	zhName:''
		// }).then(res=>{
		// 	console.log(res)
		// 	if(res&&res.length>0){
		// 		this.selectList=res
		// 	}
		// })
		console.log(415552,this.zjitems)
	},
	onReady() {
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		if (this.grInfo.grqch != this.grInfo.zjhm) {
			this.formData.fddbrqc = this.grInfo.grqch
			this.formData.fddbrzjlb = this.grInfo.zjlb
			this.formData.fddbrzjhm = this.grInfo.zjhm
			this.formData.fddbrlxdh = this.grInfo.yddhhm
		}
		this.$refs.form.setRules({
			xzqhxh: this.$util.rules({
				label: '企业注册所在省/市/区',
				rules: ['required']
			}),
			yhkxzqh: this.$util.rules({
				label: '银行卡所在省/市/区',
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
			qysh: this.$util.rules({
				label: '纳税人识别号',
				rules: ['required']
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
			yx: this.$util.rules({
				label: '单位邮箱',
				rules: ['required','emailRules']
			}),
			wxh: this.$util.rules({
				label: '微信号',
				rules: ['required']
			}),
			yddhhm: this.$util.rules({
				label: '单位联系电话',
				rules: ['required']
			}),
			zzzjqc: this.$util.rules({
				label: '资质证件全称',
				rules: ['required']
			}),
			zzzjhm: this.$util.rules({
				label: '资质证件号码',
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
	methods: {
		datetimeFn(){
			this.datetimeShow=true
			this.$refs.datetime.show()
		},
		maskClick(e){
			this.datetimeShow=false
			this.formData.zjsxrq=e
			this.$refs.datetime.close()
			this.$forceUpdate()
		},
		maskFn(){
			this.datetimeShow=false
		},
		datetimeFn1(){
			this.datetimeShow1=true
			this.$refs.datetimenew.show()
		},
		maskClick1(e){
			this.datetimeShow1=false
			this.formData.zjsxrq2=e
			this.$refs.datetimenew.close()
			this.$forceUpdate()
		},
		maskFn1(){
			this.datetimeShow1=false
		},
		inputFnContext(){
			if(!this.iconClickShow){
				this.onClick()
			}
		},
		async onClickZh(){
			if(this.formData.qtyh){
				await this.$http.post('/zt/bank/list',{
					bankName:this.formData.qtyh,
				}).then(res=>{
					console.log(res)
					if(res&&res.length>0){
						this.qticonClickShow=true
						this.qtselectList=res
					}else{
						uni.showModal({
							title:'提示',
							content:'无搜索结果,请检查关键词是否输入正确',
							showCancel:false,
							success() {
								this.formData.khyh=''
							}
						})
					}
				})
			}else{
				uni.showToast({
					title:'搜索内容为空',
					icon:'error',
					duration:2000
				})
			}
		},
		async onClick(){
			if(this.formData.khyh){
				await this.$http.post('/zt/bank/list/zh',{
					bankName:this.formData.khzhmc!='其他银行'?this.formData.khzhmc:this.formData.qtyh,
					fjxh:this.formData.khzhxh,
					zhName:this.formData.khyh
				}).then(res=>{
					console.log(res)
					if(res&&res.length>0){
						this.iconClickShow=true
						this.selectList=res
					}else{
						uni.showModal({
							title:'提示',
							content:'无搜索结果,请检查关键词是否输入正确',
							showCancel:false,
							success() {
								
							}
						})
					}
				})
			}else{
				uni.showToast({
					title:'搜索内容为空',
					icon:'error',
					duration:2000
				})
			}
		},
		btnClick(){
			this.iconClickShow=false
		},
		qtbtnClick(){
			this.qticonClickShow=false
		},
		change(e) {
		  this.selectList.forEach(v=>{
			  if(v.xh==e){
				  this.formData.khyh=v.zdz
				  this.iconClickShow=false
			  }
		  })
		},
		changeQt(e) {
		  this.qtselectList.forEach(v=>{
			  if(v.xh==e){
				  this.formData.qtyh=v.zdz
				  this.qticonClickShow=false
			  }
		  })
		},
		yhChange(e){
			console.log(127,e)
			this.khyhitems.forEach(v=>{
				if(v.text==e){
					this.formData.khzhmc=v.text
					this.formData.khzhxh=v.xh
				}
			})
		},
		// 获取选择的地区
		handleGetRegion(region) {
			console.log(12, region);
			if (String(region[2].dicvalue).length == 6) {
				this.formData.xzqhxh = region[2].dicvalue;
			}
			this.region = region;
		},
		// 获取选择的地区
		handleGetRegion_yh(region_yh) {
			console.log(12, region_yh);
			if (String(region_yh[2].dicvalue).length == 6) {
				this.formData.yhkxzqh = region_yh[2].dicvalue;
			}
			this.region_yh = region_yh;
		},
		validate() {
			return new Promise((resolve, reject) => {
				this.$refs.form
					.validate()
					.then(res => {
						resolve(1);
					})
					.catch(err => {
						resolve(0);
					});
			});
		}
	}
};
</script>

<style lang="scss" scoped>
	.mask{
		width: 100vw;
		height: 100vh;
		overflow: hidden;
		background: rgba(0, 0, 0, 0.2);
		z-index: 900;
		position: fixed;
		top: 0;
		left: 0;
		.mask-wrap{
			padding: 16px;
			width: 90%;
			max-width: 350px;
			height: auto;
			background-color: #fff;
			position: absolute;
			z-index: 1;
			left: 50%;
			top: 50%;
			transform: translate(-50%, -50%);
			border-radius: 5px;
			.mask-btn{
				display: flex;
				justify-content: center;
				width: 100%;
				margin: 16px 0;
			}
			.mask-content{
				display: flex;
				justify-content: center;
				width: 100%;
				margin: 16px 0;
			}
		}
	}
</style>
