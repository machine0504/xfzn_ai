<template>
	<view>
		<uni-section title="单位基本信息" type="line">
			<view class="example">
				<uni-forms ref="form" :modelValue="formData">
					<uni-forms-item name="dwqch" required label="全称" label-width="100">
						<uni-easyinput v-model="dwvalue"  @blur="inputFnDwName"
						 placeholder="请输入单位全称,点击搜索,支持模糊搜索" type="textarea" autoHeight suffixIcon="search" @iconClick="onClickDw"/>
					</uni-forms-item>
					<view class="line"></view>
					<template v-if="dwSearchShow">
						<uni-forms-item name="xzqhxh" required label="注册所在地" label-width="100">
							<pick-regions @getRegion="handleGetRegion">
								<view class="custom-input-wrapper">
									<uni-easyinput v-model="regionName" placeholder="点击选择" suffixIcon="right" disabled
										:inputBorder="false" />
								</view>
							</pick-regions>
						</uni-forms-item>
						<view class="line"></view>
						<uni-section title="统一社会信用代码" type="circle">
							<view class="example1">
								<uni-forms-item name="zjhm" required label="证件号码" label-width="100">
									<uni-easyinput v-model="formData.zjhm" placeholder="请输入" :inputBorder="false" maxlength="18" />
								</uni-forms-item>
								<view class="line"></view>
								<uni-forms-item name="zjyxqlx" required label="证件有效类型" label-width="100">
									<uni-data-select v-model="formData.zjyxqlx" :localdata="zjyxqlxArr" :clear="false"
										:border="false" placeholder="请选择"></uni-data-select>
								</uni-forms-item>
								<view class="line"></view>
								<uni-forms-item name="zjsxrq" required label="证件生效日期" label-width="100">
									<view class="custom-input-wrapper">
										<uni-datetime-picker :border="false" ref="datetime" type="date"
											v-model="formData.zjsxrq" @change="maskClick" />
									</view>
								</uni-forms-item>
								<view class="line"></view>
								<template v-if="formData.zjyxqlx=='0'">
									<uni-forms-item name="zjsxrq2" required label="统一社会信用代码证件失效日期" label-width="100">
										<view class="custom-input-wrapper">
											<uni-datetime-picker :border="false" ref="datetimenew" type="date" :clear-icon="false"
												v-model="formData.zjsxrq2" @change="maskClick1" />
										</view>
									</uni-forms-item>
									<view class="line"></view>
								</template>
							</view>
						</uni-section>
						<view class="line"></view>
						<uni-forms-item name="sshy" required label="所属行业" label-width="100">
							<uni-easyinput v-model="formData.sshy" placeholder="请输入" type="textarea" autoHeight />
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item name="lxxxdz" required label="通讯地址" label-width="100">
							<uni-easyinput v-model="formData.lxxxdz" placeholder="请输入" type="textarea" autoHeight />
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item name="yx" required label="单位邮箱" label-width="100">
							<uni-easyinput v-model="formData.yx" placeholder="请输入" :inputBorder="false" />
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item name="wxh" required label="微信号" label-width="100">
							<uni-easyinput v-model="formData.wxh" placeholder="请输入" :inputBorder="false" />
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item name="yzbm" required label="邮政编码" label-width="100">
							<uni-easyinput v-model="formData.yzbm" placeholder="请输入" :inputBorder="false" />
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item name="yddhhm" required label="联系电话" label-width="100">
							<uni-easyinput v-model="formData.yddhhm" placeholder="请输入" :inputBorder="false" type="number" />
						</uni-forms-item>
						<view class="line"></view>
					</template>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="结算账户信息" type="line" v-show="dwSearchShow">
			<view class="example">
				<uni-forms ref="form1" :modelValue="formData">
					<uni-forms-item label="开户总行" name="khzhmc" required label-width="100">
						<uni-data-select v-model="formData.khzhmc" :localdata="khyhitems" :clear="false" :border="false"
							@change="yhChange" placeholder="请选择开户银行"></uni-data-select>
					</uni-forms-item>
					<view class="line"></view>
					<template v-if="formData.khzhmc=='其他银行'">
						<uni-forms-item label="总行名称" name="qtyh" required label-width="100">
							<uni-easyinput v-model="formData.qtyh" placeholder="请输入关键词点击搜索" @blur="inputFnZhName" type="textarea" autoHeight
								suffixIcon="search" @iconClick="onClickZh" />
						</uni-forms-item>
						<view class="line"></view>
					</template>
					<uni-forms-item label="开户支行所在地" name="yhkxzqh" required label-width="100">
						<pick-regions @getRegion="handleGetRegion_yh">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="regionName_yh" placeholder="点击选择" suffixIcon="right" disabled
									:inputBorder="false" />
							</view>
						</pick-regions>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="开户支行名称" name="khyh" required label-width="100">
						<uni-easyinput v-model="formData.khyh" @blur="inputFnContext" placeholder="请输入关键词点击搜索"
							type="textarea" autoHeight suffixIcon="search" @iconClick="onClick" />
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="银行卡号" name="yhzh" required label-width="100">
						<uni-easyinput v-model="formData.yhzh" placeholder="请输入" :inputBorder="false" />
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="法定代表人信息" type="line">
			<view class="example">
				<uni-forms ref="form2" :modelValue="formData">
					<uni-forms-item label="姓名" name="fddbrqc" required label-width="100">
						<uni-easyinput v-model="formData.fddbrqc" placeholder="请输入" :inputBorder="false" disabled />
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件类别" name="fddbrzjlb" required label-width="100">
						<uni-easyinput v-model="formData.fddbrzjlb" placeholder="请输入" :inputBorder="false" disabled />
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件号码" name="fddbrzjhm" required label-width="100">
						<uni-easyinput v-model="formData.fddbrzjhm" placeholder="请输入" :inputBorder="false" disabled />
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="联系电话" name="fddbrlxdh" required label-width="100">
						<uni-easyinput v-model="formData.fddbrlxdh" placeholder="请输入" :inputBorder="false" disabled />
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
				<button @click="submitDwRegister" style="margin-top: 15px;" type="primary">提交</button>
			</view>
		</uni-section>
		<view class="mask" v-if="iconClickShow">
			<view class="mask-wrap">
				<view class="mask-btn">
					<button size="mini" @click="btnClick">重新搜索</button>
				</view>
				<view class="mask-content">
					<cus-selects placeholder="点击选择支行名称" :filterable='true' :searchType='1' :size="300"
						:closeSelect.sync='close' :data="selectList" v-model="value" @change='change' :clearable='true'
						:valueType="alias"></cus-selects>
				</view>
			</view>
		</view>
		<view class="mask" v-if="qticonClickShow">
			<view class="mask-wrap">
				<view class="mask-btn">
					<button size="mini" @click="qtbtnClick">重新搜索</button>
				</view>
				<view class="mask-content">
					<cus-selects placeholder="点击选择总行名称" :filterable='true' :searchType='1' :size="300"
						:closeSelect.sync='close' :data="qtselectList" v-model="zhvalue" @change='changeQt'
						:clearable='true' :valueType="alias"></cus-selects>
				</view>
			</view>
		</view>
		<view class="mask" v-if="dwiconClickShow">
			<view class="mask-wrap">
				<view class="mask-btn">
					<button size="mini" @click="dwbtnClick">重新搜索</button>
				</view>
				<view class="mask-content">
					<cus-selects placeholder="点击选择单位全称" :filterable='true' :searchType='1' :size="300"
						:closeSelect.sync='close' :data="dwselectList" v-model="dwvalue" @change='changeDw'
						:clearable='true' :valueType="aliasDw"></cus-selects>
				</view>
			</view>
		</view>
	</view>
</template>
<script>
	import pickRegions from '../components/pick-regions/pick-regions.vue'
	import cusSelects from '@/components/cus-selects-fan/cus-selects-fan.vue'
	export default {
		components:{ pickRegions,cusSelects },
		data() {
			return {
				grInfo: null,
				region: [],
				region_yh: [],
				formData: {
					dwlb:'',
					xzqhxh: '',
					yhkxzqh: '',
					dwqch: '',
					zjmc: '统一社会信用代码',
					zjhm: '',
					sshy: '',
					lxxxdz: '',
					yzbm: '',
					yx: '',
					wxh: '',
					yddhhm: '',
					//
					khzhmc: '', //开户总行，数据库无此字段
					khzhxh: '',
					qtyh: '',
					//
					khyh: '',
					yhzh: '',
					zhlb: '对公账户',
					fddbrqc: '',
					fddbrzjlb: '居民身份证',
					fddbrzjhm: '',
					fddbrlxdh: '',
					zjyxqlx: '1',
					zjsxrq: '',
					zjsxrq2: '',
					fzrlxdh: ''
				},
				khyhitems: [],
				zhlbitems: [{
						value: '对公账户',
						text: '对公账户',
					},
					{
						value: '法人账户',
						text: '法人账户',
					}
				],
				zjyxqlxArr: [{
					value: "0",
					text: "非长期有效"
				}, {
					value: "1",
					text: "长期有效"
				}, ],
				//
				value: '',
				zhvalue:'',
				dwvalue:'',
				selectList: [ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
				],
				qtselectList: [ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
				],
				dwselectList: [ //根据自己需求获得的下拉数据，如果数据不是{label:'',value:''}结构的就需要起一个别名来代指一下，就需要valueType
				],
				alias: { //别名来代指一下
					label: 'zdz',
					value: 'xh'
				},
				aliasDw:{
					label:'Name',
					value:'Name'
				},
				close: false,
				iconClickShow: false,
				qticonClickShow: false,
				dwiconClickShow: false,
				dwSearchShow:false,
				regionName:'',
				faceResult:false,
				resultObj: {},
				token:'',
			};
		},
		computed: {
			// regionName() {
			// 	// 转为字符串
			// 	console.log(23, this.region);
			// 	return this.region.map(item => item.dickey).join(' ');
			// },
			regionName_yh() {
				// 转为字符串
				console.log(23, this.region_yh);
				return this.region_yh.map(item => item.dickey).join(' ');
			}
		},
		watch:{
			regionName(nval,oval){
				// 转为字符串
				console.log(23, this.region);
				return this.region.map(item => item.dickey).join(' ');
			}
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.smrz==0) {
				uni.showModal({
					title: '提示',
					content: '请先实名,完善个人信息',
					showCancel: false,
					success: (res) => {
						if (res.confirm) {
							
							uni.navigateTo({
								url: '/pages/subPackages/grinfo/idcard'
							})
						}
					}
				})
			}else{
				this.resultObj = this.$store.getters['moduleFace/getResultObj'] || {}
				this.getFaceResultFn()
			}
		},
		async onReady() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			this.token = this.$store.getters['moduleLogin/getToken'];
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				this.formData.fddbrqc = this.grInfo.grqch
				this.formData.fddbrzjlb = this.grInfo.zjlb
				this.formData.fddbrzjhm = this.grInfo.zjhm
				this.formData.fddbrlxdh = this.grInfo.yddhhm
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
						value: v.zdz,
						text: v.zdz,
						xh: v.xh
					});
				});
				this.khyhitems = copyData;
				this.formData.khzhmc = this.khyhitems[0].value;
				this.formData.khzhxh = this.khyhitems[0].xh;
			}
			this.$refs.form.setRules({
				xzqhxh: this.$util.rules({
					label: '企业注册所在省/市/区',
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
				yx: this.$util.rules({
					label: '单位邮箱',
					rules: ['required', 'emailRules']
				}),
				wxh: this.$util.rules({
					label: '微信号',
					rules: ['required']
				}),
				yddhhm: this.$util.rules({
					label: '单位联系电话',
					rules: ['required']
				}),
			});
			this.$refs.form1.setRules({
				khzhmc: this.$util.rules({
					label: '开户银行',
					rules: ['required']
				}),
				qtyh: this.$util.rules({
					label: '总行名称',
					rules: ['required']
				}),
				khyh: this.$util.rules({
					label: '开户支行',
					rules: ['required']
				}),
				yhzh: this.$util.rules({
					label: '银行账号',
					rules: ['required']
				}),
				yhkxzqh: this.$util.rules({
					label: '银行卡所在省/市/区',
					rules: ['required']
				}),
			})
			this.$refs.form2.setRules({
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
			})
		},
		methods: {
			async getFaceResultFn(){
				if (this.resultObj.biz_id) {
				  await this.$com.showLoading();
				  await this.$api.getResult(this.resultObj).then(async (res) => {
							console.log(res)
							if(res.status == 'OK'&&res.liveness_result.result=='PASS'&&res.verify_result.result_faceid.confidence > res.verify_result.result_faceid.thresholds['1e-4']){
								this.faceResult=true
								this.submitDwRegister()
							}else{
								uni.showModal({
									title:'提示',
									content:'人脸识别认证失败!',
									icon:Error,
									showCancel:false
								})
							}
				      await this.$com.hideLoading()
				    })
				}
			},
			maskClick(e) {
				this.formData.zjsxrq = e
				this.$refs.datetime.close()
				this.$forceUpdate()
			},
			maskClick1(e) {
				this.formData.zjsxrq2 = e
				this.$refs.datetimenew.close()
				this.$forceUpdate()
			},
			inputFnContext() {
				if (!this.iconClickShow) {
					this.onClick()
				}
			},
			inputFnZhName(){
				if (!this.qticonClickShow) {
					this.onClickZh()
				}
			},
			inputFnDwName(){
				if (!this.dwiconClickShow) {
					this.onClickDw()
				}
			},
			async onClickDw(){
				this.formData.dwqch=this.dwvalue
				//模糊搜索单位
				if(this.formData.dwqch){
					await this.$http.post('/zt/dw/queryOrgNameByOther',{
						dwmc:this.formData.dwqch
					}).then(res=>{
						if (res && res.length > 0) {
							this.dwiconClickShow = true
							this.dwselectList = res
						}else{
							uni.showModal({
								title:'温馨提示',
								content:'无搜索内容,请检查输入内容是否正确',
								showCancel:false
							})
						}
					})
				}else{
					uni.showModal({
						title:'温馨提示',
						content:'搜索内容不能为空',
						showCancel:false
					})
				}
			},
			async onClickZh() {
				if (this.formData.qtyh) {
					await this.$http.post('/zt/bank/list', {
						bankName: this.formData.qtyh,
					}).then(res => {
						console.log(res)
						if (res && res.length > 0) {
							this.qticonClickShow = true
							this.qtselectList = res
						} else {
							uni.showModal({
								title: '提示',
								content: '无搜索结果,请检查关键词是否输入正确',
								showCancel: false,
								success() {
									this.formData.khyh = ''
								}
							})
						}
					})
				} else {
					uni.showToast({
						title: '搜索内容为空',
						icon: 'error',
						duration: 2000
					})
				}
			},
			async onClick() {
				if (this.formData.khyh) {
					await this.$http.post('/zt/bank/list/zh', {
						bankName: this.formData.khzhmc != '其他银行' ? this.formData.khzhmc : this.formData.qtyh,
						fjxh: this.formData.khzhxh,
						zhName: this.formData.khyh
					}).then(res => {
						console.log(res)
						if (res && res.length > 0) {
							this.iconClickShow = true
							this.selectList = res
						} else {
							uni.showModal({
								title: '提示',
								content: '无搜索结果,请检查关键词是否输入正确',
								showCancel: false,
								success() {
			
								}
							})
						}
					})
				} else {
					uni.showToast({
						title: '搜索内容为空',
						icon: 'error',
						duration: 2000
					})
				}
			},
			btnClick() {
				this.iconClickShow = false
			},
			qtbtnClick() {
				this.qticonClickShow = false
			},
			dwbtnClick(){
				this.dwiconClickShow = false
			},
			change(e) {
				this.selectList.forEach(v => {
					if (v.xh == e) {
						this.formData.khyh = v.zdz
						this.iconClickShow = false
					}
				})
			},
			changeQt(e) {
				this.qtselectList.forEach(v => {
					if (v.xh == e) {
						this.formData.qtyh = v.zdz
						this.qticonClickShow = false
					}
				})
			},
			async changeDw(){
				this.formData.dwqch=this.dwvalue
				//精确查找单位
				await this.$http.post('/zt/dw/queryOrgByOther',{
					dwbs:this.formData.dwqch
				}).then(res=>{
					const accountInfo = uni.getAccountInfoSync();
					if(accountInfo.miniProgram.envVersion =='release'){
						if(res.dwqch){
							if(res.fddbr==this.grInfo.grqch){
								this.formData.xzqhxh=res.xzqhxh
								this.formData.zjyxqlx=res.zjyxqlx
								this.formData.zjsxrq=res.zjsxrq.substring(0,4)+'-'+res.zjsxrq.substring(4,6)+'-'+res.zjsxrq.substring(6,8)
								this.formData.zjhm=res.zjhm
								this.formData.sshy=res.sshy
								this.formData.lxxxdz=res.lxxxdz
								this.formData.yddhhm=res.yddhhm
								this.formData.zhlb=res.zhlb
								this.formData.yhzh=res.yhzh
								this.formData.khyh=res.khyh
								if(res.khyh){
									this.formData.khyh=res.khyh
									let NoQtyh=false
									this.khyhitems.forEach((v,m)=>{
										if(this.formData.khyh.indexOf(v.text)!=-1){
											this.formData.khzhmc=v.value
											this.formData.khzhxh=v.xh
											NoQtyh=true
										}
									})
									if(!NoQtyh){
										this.formData.khzhmc=this.khyhitems[this.khyhitems.length-1].value
										this.formData.khzhxh=this.khyhitems[this.khyhitems.length-1].xh
										this.formData.qtyh=this.formData.khyh.split('银行')[0]+'银行'
									}
								}
								this.formData.zjmc=res.zjmc
								this.regionName=res.lxs+' '+res.lxshi+' '+res.lxqx
								this.dwSearchShow=true
								this.dwiconClickShow=false
							}else{
								uni.showModal({
									title:'温馨提示',
									content:`查询法定代表人信息(${res.fddbr})与当前登录人信息不符,不允许注册`,
									showCancel:false,
									success: () => {
										uni.navigateBack()
									}
								})
							}
						}else{
							uni.showModal({
								title:'温馨提示',
								content:'无查询结果,请检查信息是否录入正确',
								showCancel:false
							})
						}
					}else{
						if(res.dwqch){
							this.formData.xzqhxh=res.xzqhxh
							this.formData.zjyxqlx=res.zjyxqlx
							this.formData.zjsxrq=res.zjsxrq.substring(0,4)+'-'+res.zjsxrq.substring(4,6)+'-'+res.zjsxrq.substring(6,8)
							this.formData.zjhm=res.zjhm
							this.formData.sshy=res.sshy
							this.formData.lxxxdz=res.lxxxdz
							this.formData.yddhhm=res.yddhhm
							this.formData.zhlb=res.zhlb
							this.formData.yhzh=res.yhzh
							if(res.khyh){
								this.formData.khyh=res.khyh
								let NoQtyh=false
								this.khyhitems.forEach((v,m)=>{
									if(this.formData.khyh.indexOf(v.text)!=-1){
										this.formData.khzhmc=v.value
										this.formData.khzhxh=v.xh
										NoQtyh=true
									}
								})
								if(!NoQtyh){
									this.formData.khzhmc=this.khyhitems[this.khyhitems.length-1].value
									this.formData.khzhxh=this.khyhitems[this.khyhitems.length-1].xh
									this.formData.qtyh=this.formData.khyh.split('银行')[0]+'银行'
								}
							}
							this.formData.zjmc=res.zjmc
							this.regionName=res.lxs+' '+res.lxshi+' '+res.lxqx
							this.dwSearchShow=true
							this.dwiconClickShow=false
						}else{
							uni.showModal({
								title:'温馨提示',
								content:'无查询结果,是否手动录入',
								success: (res1) => {
									if(res1.confirm){
										this.dwSearchShow=true
										this.dwiconClickShow=false
									}
								}
							})
						}
					}
				})
			},
			yhChange(e) {
				console.log(127, e)
				this.khyhitems.forEach(v => {
					if (v.text == e) {
						this.formData.khzhmc = v.text
						this.formData.khzhxh = v.xh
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
					this.$refs.form.validate().then(res => {
							this.$refs.form1.validate().then(res => {
									this.$refs.form2.validate().then(res => {
											resolve('数据校验成功');
										})
										.catch(err => {
											reject('数据校验失败')
										});
								})
								.catch(err => {
									reject('数据校验失败')
								});
						})
						.catch(err => {
							reject('数据校验失败')
						});
				});
			},
			async submitDwRegister() {
				if(this.dwSearchShow){
					await this.validate().then(async response => {
						// if (response) {
						// 	if(!this.faceResult){
						// 		await this.$util.face({grqch:this.formData.fddbrqc,zjhm:this.formData.fddbrzjhm},{token:this.token});
						// 	}else{
						// 		await this.$http.post('/iinew/business/getSsywxx', {
						// 			bsllywmc: '单位实名注册新建'
						// 		}).then(async res => {
						// 			this.formData.ywbh = res.ywbh
						// 			this.formData.zjsxrq=this.formData.zjsxrq.replace(/-/g,'')
						// 			this.formData.zjsxrq2=this.formData.zjsxrq2.replace(/-/g,'')
						// 			await this.$http.post("/zt/dw/dwxj", this.formData).then(async (res2) => {
						// 					// await this.share1(res.ywbh, res.dw);
						// 					await this.$http.post(
						// 					"/iinew/workflow/submit", {
						// 						ywbh: res2.ywbh,
						// 						yjnr: '同意',
						// 					}).then(async res3 => {
						// 						await this.$http.post(
						// 							'/zt/dw/changeNewDw',
						// 							res2.dw).then(
						// 						async res4 => {
						// 								//保存token
						// 								await this.$store.commit('moduleLogin/setToken',res4.token);
						// 								await this.$store.commit('moduleLogin/setLogin',true);
						// 								await this.$api.getLoginedUserInfo().then(async res5 => {
						// 										res5.userinfo.dqdwlb =res5.dwinfo.dwlb;
						// 										await this.$store.commit('moduleGrInfo/setGrInfo',res5);
						// 											await uni.showModal({title: '提示',content: '注册成功!',showCancel: false,
						// 													success: res7 => {
						// 														if (res7.confirm) {
						// 															this.$store.commit('moduleFace/setResultObj',{biz_id:'',biz_no:''});
						// 															uni.switchTab({
						// 																url: '/pages/mine/mine'
						// 														});
						// 												}
						// 											}
						// 										});
						// 									});
						// 							})
						// 					})
						// 				});
						// 		})
						// 	}
						// }
					}).catch(err=>{
						uni.showToast({
							title:err,
							icon:'error',
							duration:3000
						})
					})
				}else{
					uni.showModal({
						title:'温馨提示',
						content:'请先搜索完善单位注册信息',
						showCancel:false
					})
				}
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
	.mask {
		width: 100vw;
		height: 100vh;
		overflow: hidden;
		background: rgba(0, 0, 0, 0.2);
		z-index: 900;
		position: fixed;
		top: 0;
		left: 0;

		.mask-wrap {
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

			.mask-btn {
				display: flex;
				justify-content: center;
				width: 100%;
				margin: 16px 0;
			}

			.mask-content {
				display: flex;
				justify-content: center;
				width: 100%;
				margin: 16px 0;
			}
		}
	}

	.example {
		padding: 16px;
	}
	.example1{
		padding: 0 16px 16px 16px;
	}

	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	.custom-input-wrapper /deep/ input {
		font-size: 16px;
		/* 设置为需要的字体大小 */
	}

	.custom-input-wrapper-picker /deep/ input {
		background-color: #fff;
	}

	.uni-forms-item__label {
		width: 100px !important;
	}

	.uni-forms-item__label text {
		font-size: 16px !important;
		// color: #303133 !important;
	}

	.uni-forms-item {
		margin-bottom: 0px !important;
		padding: 10px 0 !important;
	}

	.line {
		width: 100%;
		height: 1px;
		background-color: rgb(214, 215, 217);
	}
</style>