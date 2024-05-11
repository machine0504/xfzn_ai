<!-- 账号注册页 -->
<template>
	<view class="">
		<view class="example" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<!-- 基础用法，不包含校验规则 -->
			<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
				<uni-forms-item name="yhzh" required label="银行卡号">
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.yhzh" type="number" placeholder="请输入"/>
					</view>
				</uni-forms-item>
				<uni-forms-item name="yhkxzqh" required label="银行卡所在省/市/区">
					<pick-regions @getRegion="handleGetRegion">
						<view class="custom-input-wrapper custom-input-wrapper-picker">
							<uni-easyinput v-model="regionName" placeholder="点击选择" disabled />
						</view>
					</pick-regions>
				</uni-forms-item>
			</uni-forms>
			<button class="save-btn" type="primary" @click="save">保存</button>
		</view>
		<view class="fww-house-info-view" style="padding: 16px;" v-else>
			<view class="fww-forms">
				<uni-forms ref="form" :modelValue="formData">
						<uni-forms-item required>
							<view class="custom-input-wrapper">
								<fww-input v-model="formData.dwqch" label="单位全称:"
									disabled ></fww-input>
							</view>
						</uni-forms-item>
						<uni-forms-item required>
							<view class="custom-input-wrapper">
								<fww-input v-model="formData.zjlb" label="证件类别:"
									disabled ></fww-input>
							</view>
						</uni-forms-item>
						<uni-forms-item required>
							<view class="custom-input-wrapper">
								<fww-input v-model="formData.zjhm" label="证件号码:"
									disabled ></fww-input>
							</view>
						</uni-forms-item>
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
						<uni-forms-item name="zhlb">
							<fww-input label="账户类别:" v-model="formData.zhlb" disabled></fww-input>
						</uni-forms-item>
						<button class="save-btn" type="primary" @click="dwsave">保存</button>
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
	</view>
</template>

<script>
	import pickRegions from '../components/pick-regions/pick-regions.vue';
	import cusSelects from '@/components/cus-selects-fan/cus-selects-fan.vue'
	export default {
		components: {
			pickRegions,cusSelects
		},
		data() {
			return {
				datetimeShow:false,
				datetimeShow1:false,
				// 基础表单数据
				baseFormData: {
					yhzh: '',
					yhkxzqh:'',
				},
				formData:{
					dwqch:'',
					zjlb:'',
					zjhm:'',
					zjyxqlx: '0',
					zjsxrq: '',
					zjsxrq2: '',
					//
					khzhmc:'',//开户总行，数据库无此字段
					khzhxh:'',
					qtyh:'',
					//
					yhkxzqh:'',
					khyh:'',
					yhzh:'',
					zhlb:'对公账户'
				},
				zjyxqlxArr: [
					{
						value: "0",
						text: "非长期有效"
					},{
						value: "1",
						text: "长期有效"
					},
				],
				khyhitems:[],
				grInfo: {},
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
				region_yh:[],
				region: [],
				ywbh: '',
				eventChannel: null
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
		onReady() {
			this.$refs.form.setRules({
				yhkxzqh: this.$util.rules({
					label: '银行卡所在省/市/区',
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
			});
		},
		// onLoad(option) {
		// 	this.baseFormData.yddhhm = option.yddhhm
		// 	this.ywbh = option.ywbh
		// 	this.eventChannel = this.getOpenerEventChannel();
		// },
		async onShow() {
			// this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			// console.log(5122,this.grInfo)
			// if (this.grInfo.grqch != this.grInfo.zjhm) {
			// 	this.baseFormData.yhzh = this.grInfo.yhzh
			// }
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			console.log(513,this.grInfo)
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				if(this.grInfo.dwinfo.dwlb=='有房家庭'){
					this.baseFormData.yhzh = this.grInfo.yhzh
					if(this.grInfo.lxshm){
						let lxshm=JSON.parse(this.grInfo.lxshm)
						this.baseFormData.yhkxzqh=lxshm.yhkxzqh
						let allxzqh=this.$store.getters['moduleLogin/getXzqh']
						let sheng=[]
						let shiarr=[]
						let qxarr=[]
						allxzqh.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh.substring(0,2)+'0000'){
								sheng.push(v)
								shiarr=v.shiList
							}
						})
						shiarr.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh.substring(0,4)+'00'){
								sheng.push(v)
								qxarr=v.qxList
							}
						})
						qxarr.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh){
								sheng.push(v)
							}
						})
						this.region=sheng
					}
				}else{
					this.formData.dwqch = this.grInfo.dwinfo.dwqch
					this.formData.zjlb = this.grInfo.dwinfo.zjmc
					this.formData.zjhm = this.grInfo.dwinfo.zjhm
					this.formData.khyh = this.grInfo.dwinfo.khyh
					this.formData.yhzh = this.grInfo.dwinfo.yhzh
					if(this.grInfo.dwinfo.lxshm){
						let lxshm=JSON.parse(this.grInfo.dwinfo.lxshm)
						this.formData.zjyxqlx=lxshm.zjyxqlx
						this.formData.zjsxrq=lxshm.zjsxrq.substring(0,4)+'-'+lxshm.zjsxrq.substring(4,6)+'-'+lxshm.zjsxrq.substring(6,8)
						this.formData.zjsxrq2=lxshm.zjsxrq2.substring(0,4)+'-'+lxshm.zjsxrq2.substring(4,6)+'-'+lxshm.zjsxrq2.substring(6,8)
						this.formData.yhkxzqh=lxshm.yhkxzqh
						//开户总行名称
						this.formData.khzhmc=lxshm.khzhmc
						let allxzqh=this.$store.getters['moduleLogin/getXzqh']
						let sheng=[]
						let shiarr=[]
						let qxarr=[]
						allxzqh.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh.substring(0,2)+'0000'){
								sheng.push(v)
								shiarr=v.shiList
							}
						})
						shiarr.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh.substring(0,4)+'00'){
								sheng.push(v)
								qxarr=v.qxList
							}
						})
						qxarr.map(v=>{
							if(v.dicvalue==lxshm.yhkxzqh){
								sheng.push(v)
							}
						})
						this.region_yh=sheng
					}
				}
			}
			if (this.$store.getters['moduleLogin/getTempSelectList']) {
				this.khyhitems = this.$store.getters['moduleLogin/getTempSelectList'].khyh;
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
				})
			}
			if (this.khyhitems) {
				let copyData = [];
				this.khyhitems.forEach((v, m) => {
					copyData.push({
						value: m,
						text: v.zdz,
						xh:v.xh
					});
				});
				// this.khyhitems = JSON.parse(JSON.stringify(copyData))
				this.khyhitems=copyData
				console.log(5123,this.khyhitems)
				this.khyhitems.forEach((v,m)=>{
					if(v.text.indexOf(this.formData.khzhmc)!=-1){
						this.formData.khzhmc=v.value
						this.formData.khzhxh=v.text
					}
				})
				// this.formData.khzhmc = this.khyhitems[0].value;
				// this.formData.khzhxh = this.khyhitems[0].xh;
				console.log(126,this.formData.khzhmc,this.formData.khzhxh)
			}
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
			// 获取选择的地区
			handleGetRegion(region) {
				console.log(12, region);
				if (String(region[2].dicvalue).length == 6) {
					this.baseFormData.yhkxzqh = region[2].dicvalue;
				}
				this.region = region;
			},
			async save() {
				await this.validate().then(async res => {
					if (res) {
					await this.$http
						.post('/zt/gr/addGrBankCardInfo', {
							yhzh: this.baseFormData.yhzh,
							yhkxzqh:this.baseFormData.yhkxzqh,
						}).then(async res1 => {
							await this.$api.getLoginedUserInfo().then(async res2 => {
								res2.userinfo.dqdwlb = res2.dwinfo.dwlb
								this.$store.commit('moduleGrInfo/setGrInfo', res2);
								uni.showToast({
									title:'保存成功',
									icon:'success',
									duration:1500,
									success: () => {
										uni.navigateBack()
									}
								})
							})
						})
					}
				});
			},
			async dwsave(){
				await this.validate().then(async res => {
					if (res) {
					await this.$http
						.post('/zt/dw/editDwInfo', {
							zjyxqlx: this.formData.zjyxqlx,
							zjsxrq: this.formData.zjsxrq.replace(/-/g,''),
							zjsxrq2: this.formData.zjsxrq2.replace(/-/g,''),
							khyh: this.formData.khyh,
							yhzh: this.formData.yhzh,
							zhlb: this.formData.zhlb,
							yhkxzqh:this.formData.yhkxzqh,
							khzhmc:this.formData.khzhmc
						}).then(async res1 => {
							await this.$api.getLoginedUserInfo().then(async res2 => {
								res2.userinfo.dqdwlb = res2.dwinfo.dwlb
								this.$store.commit('moduleGrInfo/setGrInfo', res2);
								uni.showToast({
									title:'保存成功',
									icon:'success',
									duration:1500,
									success: () => {
										uni.navigateBack()
									}
								})
							})
						})
					}
				});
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
			// 获取选择的地区
			handleGetRegion_yh(region_yh) {
				console.log(12, region_yh);
				if (String(region_yh[2].dicvalue).length == 6) {
					this.formData.yhkxzqh = region_yh[2].dicvalue;
				}
				this.region_yh = region_yh;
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
					if(v.value==e){
						this.formData.khzhmc=v.text
						this.formData.khzhxh=v.xh
					}
				})
			},
			//校验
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
			},
		}
	};
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss">
	.example {
		padding: 16px;
	}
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
	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	.custom-input-wrapper /deep/ input {
		font-size: 16px;
		/* 设置为需要的字体大小 */
	}
	.custom-input-wrapper-picker /deep/ input {
		background-color: #fff;
	}
	.save-btn{
		width: 200px;
		height: 40px;
		background-color: #4baffe;
		border-radius: 10px;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 40px;
		margin-left: calc(50vw - 108px);
	}
</style>