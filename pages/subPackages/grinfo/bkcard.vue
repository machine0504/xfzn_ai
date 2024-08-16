<!-- 账号注册页 -->
<template>
	<view class="">
		<uni-section title="银行信息" type="line" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<view class="example">
				<uni-notice-bar v-if="grInfo.dwinfo.isrz==1" show-icon text="已开通分账入驻功能,如需修改基本信息,请先取消分账入驻功能后再修改" />
				<!-- 基础用法，不包含校验规则 -->
				<uni-forms ref="form" :modelValue="baseFormData">
					<uni-forms-item name="yhzh" required label="银行卡号" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yhzh" type="number" placeholder="请输入" :clear="grInfo.dwinfo.isrz==0" :disabled="grInfo.dwinfo.isrz==1" :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item name="yhkxzqh" required label="开户银行所在地" label-width="100">
						<pick-regions @getRegion="handleGetRegion" v-if="grInfo.dwinfo.isrz==0">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="regionName" placeholder="点击选择" suffixIcon="right" disabled :inputBorder="false"/>
							</view>
						</pick-regions>
						<view class="custom-input-wrapper" v-else>
							<uni-easyinput v-model="regionName" placeholder="点击选择" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
				<button type="primary" @click="save" style="margin-top: 15px;" v-if="grInfo.dwinfo.isrz==0">保存</button>
			</view>
		</uni-section>
		<uni-section title="单位信息" v-if="grInfo.dwinfo.dwlb!='有房家庭'" type="line">
			<view class="example">
				<uni-notice-bar v-if="grInfo.dwinfo.isrz==1" show-icon text="已开通分账入驻功能,如需修改基本信息,请先取消分账入驻功能后再修改" />
				<uni-forms ref="form" :modelValue="formData">
						<uni-forms-item label="单位全称" label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.dwqch"  placeholder="请输入" :inputBorder="false" disabled/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件类别" label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjlb"  placeholder="请输入" :inputBorder="false" disabled/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件号码" label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjhm"  placeholder="请输入" :inputBorder="false" disabled/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="有效期类型" name="zjyxqlx" required label-width="100">
							<uni-data-select v-model="formData.zjyxqlx" :localdata="zjyxqlxArr" :clear="false" :border="false" :disabled="grInfo.dwinfo.isrz==1"
								placeholder="请选择证件有效期类型"></uni-data-select>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item  label="生效日期" name="zjsxrq" required label-width="100">
							<uni-datetime-picker :border="false" ref="datetime" type="date" :clear-icon="false" v-model="formData.zjsxrq" @change="maskClick" :disabled="grInfo.dwinfo.isrz==1"/>
						</uni-forms-item>
						<view class="line"></view>
						<template v-if="formData.zjyxqlx=='0'">
							<uni-forms-item label="失效日期" name="zjsxrq2" required label-width="100">
								<uni-datetime-picker :border="false" ref="datetimenew" type="date" :clear-icon="false" v-model="formData.zjsxrq2" @change="maskClick1" :disabled="grInfo.dwinfo.isrz==1"/>
							</uni-forms-item>
							<view class="line"></view>
						</template>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="账户信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<view class="example">
				<uni-forms ref="form1" :modelValue="formData">
					<uni-forms-item label="开户银行" name="khzhmc" required label-width="100">
						<uni-data-select v-model="formData.khzhmc" :localdata="khyhitems" :clear="false" :border="false"  @change="yhChange"
							placeholder="请选择开户银行" :disabled="grInfo.dwinfo.isrz==1"></uni-data-select>
					</uni-forms-item>
					<view class="line"></view>
					<!-- 其他银行 -->
					<template v-if="formData.khzhmc=='16'">
						<uni-forms-item label="总行名称" name="qtyh" required label-width="100">
							<uni-easyinput v-model="formData.qtyh"  placeholder="请输入关键词点击搜索" type="textarea" autoHeight suffixIcon="search" @iconClick="onClickZh" :disabled="grInfo.dwinfo.isrz==1"/>
						</uni-forms-item>
						<view class="line"></view>
					</template>
					<uni-forms-item label="开户银行所在地" name="yhkxzqh" required label-width="100">
						<pick-regions @getRegion="handleGetRegion_yh" v-if="grInfo.dwinfo.isrz==0">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="regionName_yh" placeholder="点击选择" suffixIcon="right" disabled :inputBorder="false"/>
							</view>
						</pick-regions>
						<view class="custom-input-wrapper" v-else>
							<uni-easyinput v-model="regionName_yh" placeholder="点击选择" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="开户支行" name="khyh" required label-width="100">
						<uni-easyinput v-model="formData.khyh" @blur="inputFnContext"  placeholder="请输入关键词点击搜索" type="textarea" autoHeight suffixIcon="search" @iconClick="onClick" :disabled="grInfo.dwinfo.isrz==1"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="银行卡号" name="yhzh" required label-width="100">
						<uni-easyinput v-model="formData.yhzh" :clear="grInfo.dwinfo.isrz==0"  placeholder="请输入" :inputBorder="false" :disabled="grInfo.dwinfo.isrz==1"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="账户类别" name="zhlb" label-width="100">
<!-- 						<fww-input label="账户类别:" v-model="formData.zhlb" disabled></fww-input> -->
						<uni-easyinput v-model="formData.zhlb"  placeholder="请输入" :inputBorder="false" disabled/>
					</uni-forms-item>
					<button type="primary" @click="dwsave" style="margin-top: 15px;" v-if="grInfo.dwinfo.isrz==0">保存</button>
				</uni-forms>
			</view>
		</uni-section>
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
				zjyxqlx: this.$util.rules({
					label: '证件有效期类型',
					rules: ['required']
				}),
				zjsxrq: this.$util.rules({
					label: '证件生效日期',
					rules: ['required']
				}),
				zjsxrq2: this.$util.rules({
					label: '证件失效日期',
					rules: ['required']
				}),
			});
			this.$refs.form1.setRules({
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
				qtyh:this.$util.rules({
					label: '总行名称',
					rules: ['required']
				}),
			});
		},
		async onShow() {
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
						this.formData.zjsxrq2=lxshm.zjsxrq2?lxshm.zjsxrq2.substring(0,4)+'-'+lxshm.zjsxrq2.substring(4,6)+'-'+lxshm.zjsxrq2.substring(6,8):lxshm.zjsxrq2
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
						this.formData.khzhxh=v.xh
					}
				})
				// this.formData.khzhmc = this.khyhitems[0].value;
				// this.formData.khzhxh = this.khyhitems[0].xh;
				console.log(126,this.khyhitems[this.formData.khzhmc].text,this.formData.khzhxh)
				if(this.khyhitems[this.formData.khzhmc].text=='其他银行'){
					this.formData.qtyh=this.grInfo.dwinfo.khyh.split('银行')[0]+'银行'
				}
			}
		},
		methods: {
			maskClick(e){
				this.formData.zjsxrq=e
				this.$refs.datetime.close()
				this.$forceUpdate()
			},
			maskClick1(e){
				this.formData.zjsxrq2=e
				this.$refs.datetimenew.close()
				this.$forceUpdate()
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
				}).catch(err=>{
					uni.showToast({
						title:err,
						icon:'error',
						duration:3000
					})
				})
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
							khzhmc:this.khyhitems[this.formData.khzhmc].text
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
				}).catch(err=>{
					uni.showToast({
						title:err,
						icon:'error',
						duration:3000
					})
				})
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
						bankName:this.khyhitems[this.formData.khzhmc].text!='其他银行'?this.khyhitems[this.formData.khzhmc].text:this.formData.qtyh,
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
						this.formData.khzhmc=v.value
						this.formData.khzhxh=v.xh
					}
				})
				this.$forceUpdate()
			},
			//校验
			validate() {
				return new Promise((resolve, reject) => {
					if(this.grInfo.dwinfo.dwlb!='有房家庭'){
						this.$refs.form.validate()
							.then(res => {
								this.$refs.form1.validate()
									.then(res => {
										resolve('数据校验成功');
									})
									.catch(err => {
										rejetc('数据校验失败')
									});
							})
							.catch(err => {
								rejetc('数据校验失败')
							});
					}else{
						this.$refs.form.validate().then(res => {
								resolve('数据校验成功');
							}).catch(err => {
								rejetc('数据校验失败')
							});
					}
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
	.uni-forms-item__label{
		width: 100px !important;
	}
	.uni-forms-item__label text{
		font-size: 16px !important;
		// color: #303133 !important;
	}
	.uni-forms-item{
		margin-bottom: 0px !important;
		padding: 10px 0 !important;
	}
	.line{
		width: 100%;
		height: 1px;
		background-color: rgb(214, 215, 217);
	}
</style>