<template>
	<view class="register-page">
		<!-- 背景装饰 -->
		<view class="bg-pattern"></view>
		
		<!-- 主内容区 -->
		<view class="content-wrapper">
			<!-- 页面标题 -->
			<view class="page-title">
				<text class="title-main">用户注册</text>
<!-- 				<text class="title-sub">完善信息，开启服务</text> -->
			</view>
			
			<!-- 注册表单 -->
			<view class="form-container">
				<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
					<uni-forms-item name="grqch" required>
						<uni-easyinput 
							v-model="baseFormData.grqch" 
							placeholder="请输入姓名" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
					<uni-forms-item name="zjlb" required>
						<uni-data-select 
							v-model="baseFormData.zjlb" 
							:localdata="zjitems"
							class="form-select"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
					<template v-if="baseFormData.zjlb === '居民身份证'">
						<uni-forms-item name="idzjhm" required>
							<uni-easyinput 
								v-model="baseFormData.zjhm" 
								type="idcard" 
								placeholder="请输入身份证号码" 
								class="form-input"
								:placeholderStyle="placeholderStyle"
							/>
						</uni-forms-item>
					</template>
					<template v-else>
						<uni-forms-item name="zjhm" required>
							<uni-easyinput 
								v-model="baseFormData.zjhm" 
								placeholder="请输入证件号码" 
								class="form-input"
								:placeholderStyle="placeholderStyle"
							/>
						</uni-forms-item>
					</template>
					
<!-- 					<uni-forms-item name="lxxxdz" required>
						<uni-easyinput 
							v-model="baseFormData.lxxxdz" 
							placeholder="请输入联系地址" 
							class="form-input"
							:placeholder-style="{color: '#999'}"
						/>
					</uni-forms-item> -->
					
					<uni-forms-item name="dlmm" required>
						<uni-easyinput 
							type="password" 
							v-model="baseFormData.dlmm" 
							placeholder="请输入密码" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
					<uni-forms-item name="dlmmSet" required>
						<uni-easyinput 
							type="password" 
							v-model="baseFormData.dlmmSet" 
							placeholder="请再次输入密码" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
<!-- 					<uni-forms-item name="yzbm" required>
						<uni-easyinput 
							type="number" 
							v-model="baseFormData.yzbm" 
							placeholder="请输入邮政编码" 
							class="form-input"
							:placeholder-style="{color: '#999'}"
						/>
					</uni-forms-item> -->
					
<!-- 					<uni-forms-item name="xzqhxh" required>
						<pick-regions 
							@getRegion="handleGetRegion"
						>
							<uni-easyinput 
								v-model="regionName" 
								placeholder="点击选择行政区划" 
								disabled 
								class="form-input"
								:placeholder-style="{color: '#999'}"
							/>
						</pick-regions>
					</uni-forms-item> -->
					
<!-- 					<view class="btn-group">
						<button 
							class="btn-primary get-phone-btn" 
							type="primary" 
							open-type="getPhoneNumber" 
							@getphonenumber="getPhoneNumber"
						>
							获取本机号码
						</button>
					</view> -->
					
					<uni-forms-item name="dlzh" required>
						<uni-easyinput 
							v-model="baseFormData.dlzh" 
							type="number" 
							placeholder="请输入手机号" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
<!-- 					<uni-forms-item name="wxh" required>
						<uni-easyinput 
							v-model="baseFormData.wxh" 
							placeholder="请输入微信号" 
							class="form-input"
							:placeholder-style="{color: '#999'}"
						/>
					</uni-forms-item> -->
					
					<!-- 用户协议勾选 -->
					<uni-forms-item name="agreement" required>
						<view class="agreement-group">
							<checkbox 
								v-model="baseFormData.agreement" 
								color="#4080ff"
								class="agreement-checkbox"
							/>
							<text class="agreement-text">
								我已阅读并同意
								<text class="link-text" @click="showUserAgreement">《用户协议》</text>
								和
								<text class="link-text" @click="showPrivacyPolicy">《隐私政策》</text>
							</text>
						</view>
					</uni-forms-item>
				</uni-forms>
				
				<!-- 提交按钮 -->
				<button 
					class="btn-primary submit-btn" 
					type="primary" 
					@click="goRegister"
				>
					认证注册
				</button>
			</view>
		</view>
		
		<!-- 协议查看模态框 -->
		<view class="modal-mask" v-if="showModal">
			<view class="modal-container">
				<view class="modal-header">
					<text class="modal-title">{{ modalTitle }}</text>
					<text class="close-btn" @click="hideModal">×</text>
				</view>
				<view class="modal-content" :class="modalType">
					<scroll-view scroll-y class="content-scroll">
						<text class="modal-text">{{ modalContent }}</text>
					</scroll-view>
				</view>
				<view class="modal-footer">
					<button class="btn-confirm" @click="hideModal">我已阅读</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import pickRegions from '../components/pick-regions/pick-regions.vue';
export default {
	components: { pickRegions },
	data() {
		return {
			// 基础表单数据
			baseFormData: {
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				// lxxxdz: '',
				dlmm: '',
				dlmmSet: '',
				// yzbm: '',
				// xzqhxh: '',
				dlzh: '',
				// wxh: '',
				// smrz: 0,
				agreement: false // 新增协议勾选状态
			},
			zjitems: [],
			region: [],
			placeholderStyle: "color:#999;",
			loading: false,
			showModal: false, // 模态框显示状态
			modalTitle: '', // 模态框标题
			modalContent: '', // 模态框内容
			modalType: '' // 模态框类型（协议/隐私政策）
		};
	},
	computed: {
		regionName() {
			return this.region.map(item => item.dickey).join(' ');
		}
	},
	onReady() {
		this.$refs.form.setRules({
			grqch: this.$util.rules({
				label: '个人全称',
				rules: ['required', 'minLength:2']
			}),
			zjlb: this.$util.rules({
				label: '证件类别',
				rules: ['required']
			}),
			idzjhm: this.$util.rules({
				label: '证件号码',
				rules: ['length:18||15', 'idRules']
			}),
			zjhm: this.$util.rules({
				label: '证件号码',
				rules: ['required']
			}),
			lxxxdz: this.$util.rules({
				label: '联系地址',
				rules: ['required']
			}),
			dlmm: this.$util.rules({
				label: '登录密码',
				rules: ['required','minLength:8','maxLength:15','pasRules']
			}),
			dlmmSet: this.$util.rules({
				label: '确认密码',
				rules: ['required','minLength:8','maxLength:15','pasRules']
			}),
			yzbm: this.$util.rules({
				label: '邮政编码',
				rules: ['required']
			}),
			xzqhxh: this.$util.rules({
				label: '行政区划',
				rules: ['required']
			}),
			dlzh: this.$util.rules({
				label: '手机号',
				rules: ['required', 'length:11', 'phoneRules']
			}),
			wxh: this.$util.rules({
				label: '微信号',
				rules: ['required']
			}),
			agreement: this.$util.rules({ // 新增协议验证规则
				label: '用户协议',
				rules: ['required']
			})
		});
	},
	onLoad(option){
		this.baseFormData.dlzh=option.dlzh;
	},
	async onShow() {
		if(this.$store.getters['moduleLogin/getTempSelectList']){
			this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
		}else{
			await this.$http.get('/dictionary/bzzdzAll').then(async res => {
				let tempSelectList={}
				res.forEach(val=>{
					if(val.sfyx==='有效'){
						if(tempSelectList[val.zddm]){
							tempSelectList[val.zddm].push(val)
						}else{
							tempSelectList[val.zddm] = [];
							tempSelectList[val.zddm].push(val);
						}
					}
				})
				this.zjitems=tempSelectList.jyzzjmc
			})
		}
		if (this.zjitems) {
			let copyData = [];
			this.zjitems.forEach((v, m) => {
				copyData.push({
					value: m,
					text: v.zdz
				});
			});
			this.zjitems = copyData;
			this.baseFormData.zjlb = this.zjitems[0].value;
		}
		await this.$http.post('/iinew/ywdy/getYwdy', { llywmc: '个人实名注册新建' }).then(res => {
			this.baseFormData.smrz = res.ywdy.sfsmrz;
		});
	},
	methods: {
		// 获取选择的地区
		handleGetRegion(region) {
			if (String(region[2].dicvalue).length == 6) {
				this.baseFormData.xzqhxh = region[2].dicvalue;
			}
			this.region = region;
		},
		//获取手机号
		getPhoneNumber(e){
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				this.$http.get('/zt/gr/getPhonenumberByWx',{code:e.detail.code}).then(res=>{
					this.baseFormData.dlzh=res.phoneNumber
				})
			}
		},
		// 显示用户协议
		showUserAgreement() {
			this.modalTitle = '用户协议';
			this.modalContent = `
					用户协议内容示例：

					1. 注册与登录
					用户需提供真实有效的个人信息完成注册，确保账号安全。

					2. 服务使用
					用户可在平台内享受相关服务，但需遵守法律法规及平台规则。

					3. 隐私保护
					平台将保护用户隐私，未经允许不会向第三方披露个人信息。

					4. 账号安全
					用户需妥善保管账号密码，因账号泄露导致的损失由用户自行承担。

					5. 服务终止
					平台有权在用户违反协议时终止服务，且不承担任何责任。

					（此处为示例内容，实际项目中应替换为完整协议）
					`;
			this.modalType = 'agreement';
			this.showModal = true;
		},
		// 显示隐私政策
		showPrivacyPolicy() {
			this.modalTitle = '隐私政策';
			this.modalContent = `
					隐私政策内容示例：

					1. 信息收集
					平台收集用户注册信息、使用记录等，用于提供服务和优化体验。

					2. 信息使用
					收集的信息仅用于平台服务相关用途，不会用于其他商业目的。

					3. 信息共享
					除非获得用户同意或法律法规要求，平台不会向第三方共享用户信息。

					4. 信息安全
					平台采取技术措施保护用户信息安全，但不保证绝对安全。

					5. 未成年人保护
					平台重视未成年人隐私保护，未成年人使用服务需获得监护人同意。

					（此处为示例内容，实际项目中应替换为完整政策）
					`;
			this.modalType = 'privacy';
			this.showModal = true;
		},
		// 隐藏模态框
		hideModal() {
			this.showModal = false;
		},
		// 注册处理
		async goRegister() {
			if (this.loading) return;
			this.loading = true;
			
			await this.validate().then(async res => {
				if (res) {
					if(this.baseFormData.dlmm !== this.baseFormData.dlmmSet){
						uni.showModal({
							title: '提示',
							content: '两次输入的密码不一致',
							showCancel: false
						});
						this.loading = false;
						return;
					}
					
					// 显示加载状态
					uni.showLoading({
						title: '注册中...'
					});
					
					try {
						// 模拟注册请求（实际项目中替换为真实接口调用）
						await this.$http.post('/zt/gr/grxj', {
							grqch: this.baseFormData.grqch,
							zjlb: '居民身份证',
							zjhm: this.baseFormData.zjhm,
							// yddhhm: this.baseFormData.dlzh,
							dlzh: this.baseFormData.dlzh,
							openid:'',
							dlmm:this.baseFormData.dlmm,
							// wxh: this.baseFormData.wxh,
							// lxxxdz:'',
							// smrz: 0,
							// yzbm: '',
							// yhkxzqh:this.baseFormData.yhkxzqh,
							// zjyxqlx: this.baseFormData.zjyxqlx,
							// zjsxrq: this.baseFormData.zjsxrq,
							// zjsxrq2: this.baseFormData.zjsxrq2,
							// khyh:this.baseFormData.khyh,
							// yhzh:this.baseFormData.yhzh,
							// #ifdef APP
								zcfs:'APP',
							// #endif
							// #ifdef H5
								zcfs:'H5',
							// #endif
							// xsdlgrxh:this.xsdlgrxh,
							// xsdldwxh:this.xsdldwxh,
						}).then(async res=>{
							// 注册成功逻辑
							uni.hideLoading();
							await this.$http.post('/zt/gr/login',{ 
									dlzh: this.baseFormData.dlzh,
									dlmm: this.baseFormData.dlmm
								 }).then(async res2 => {
									//保存token
									await this.$store.commit('moduleLogin/setToken', res2.token);
									await this.$store.commit('moduleLogin/setLogin', true);
									await this.$api.getLoginedUserInfo().then(async res3 => {
										res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
										await this.$store.commit('moduleGrInfo/setGrInfo', res3);
										await uni.showModal({
											title: '提示',
											content: '注册成功!',
											showCancel: false,
											success: () => {
												uni.switchTab({
													url: '/pages/index/index'
												});
											}
										});
									});
								});
							});
					} catch (error) {
						uni.hideLoading();
						uni.showToast({
							title: '注册失败，请稍后重试',
							icon: 'none'
						});
					} finally {
						this.loading = false;
					}
				} else {
					this.loading = false;
				}
			});
		},
		//校验
		validate() {
			return new Promise((resolve, reject) => {
				this.$refs.form
					.validate()
					.then(() => resolve(true))
					.catch(() => resolve(false));
			});
		},
		copyLxdh() {
			this.baseFormData.wxh = this.baseFormData.dlzh;
		}
	}
};
</script>

<style lang="scss">
/* 全局样式 */
page {
	background-color: #f5f7fa;
	min-height: 100vh;
}

.register-page {
	position: relative;
	min-height: 100vh;
}

/* 背景装饰 */
.bg-pattern {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 35%;
	background: linear-gradient(135deg, #4080ff, #2a5bd7);
	border-radius: 0 0 40% 40% / 15%;
	z-index: 0;
}

/* 内容包装器 */
.content-wrapper {
	position: relative;
	z-index: 1;
	padding: 30px 20px;
	max-width: 500px;
	margin: 0 auto;
}

/* 页面标题 */
.page-title {
	text-align: center;
	margin-bottom: 40px;
}

.title-main {
	font-size: 28px;
	font-weight: 700;
	color: #333;
	margin-bottom: 10px;
	line-height: 1.3;
}

.title-sub {
	font-size: 16px;
	color: #666;
	letter-spacing: 1px;
}

/* 表单容器 */
.form-container {
	background-color: #fff;
	border-radius: 16px;
	padding: 30px;
	box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
	margin-bottom: 30px;
}

/* 表单元素样式 */
.form-input, .form-select {
	border-bottom: 1px solid #e5e5e5;
	padding: 12px 0;
	font-size: 16px;
	color: #333;
}

.form-input:focus, .form-select:focus {
	border-color: #4080ff;
}

/* 按钮组 */
.btn-group {
	display: flex;
	justify-content: flex-end;
	margin: 15px 0 25px;
}

.get-phone-btn {
	padding: 6px 16px;
	font-size: 14px;
	border-radius: 4px;
}

/* 协议勾选区域 */
.agreement-group {
	display: flex;
	align-items: center;
	padding: 12px 0;
}

.agreement-checkbox {
	margin-right: 8px;
}

.agreement-text {
	font-size: 14px;
	color: #666;
}

.link-text {
	color: #4080ff;
	text-decoration: underline;
	margin: 0 2px;
}

/* 主按钮样式 */
.btn-primary {
	display: block;
	width: 100%;
	height: 48px;
	line-height: 48px;
	background-color: #4080ff;
	color: #fff;
	font-size: 16px;
	font-weight: 500;
	border-radius: 8px;
	margin-top: 30px;
	transition: all 0.3s;
}

.btn-primary:active {
	transform: scale(0.98);
}

.btn-primary:disabled {
	background-color: #c5d4f0;
	cursor: not-allowed;
}

.submit-btn {
	margin-top: 20px;
}

/* 协议模态框 */
.modal-mask {
	position: fixed;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	background-color: rgba(0, 0, 0, 0.5);
	z-index: 1000;
	display: flex;
	justify-content: center;
	align-items: center;
}

.modal-container {
	background-color: #fff;
	border-radius: 12px;
	width: 90%;
	max-width: 500px;
	max-height: 80vh;
	overflow: hidden;
}

.modal-header {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 16px 20px;
	border-bottom: 1px solid #e5e5e5;
}

.modal-title {
	font-size: 18px;
	font-weight: 600;
	color: #333;
}

.close-btn {
	font-size: 24px;
	color: #999;
}

.modal-content {
	padding: 20px;
}

.agreement .modal-content {
	height: calc(80vh - 120px);
}

.privacy .modal-content {
	height: calc(80vh - 120px);
}

.content-scroll {
	height: 100%;
}

.modal-text {
	font-size: 14px;
	color: #333;
	line-height: 1.6;
}

.modal-footer {
	padding: 16px 20px;
	border-top: 1px solid #e5e5e5;
	display: flex;
	justify-content: center;
}

.btn-confirm {
	background-color: #4080ff;
	color: #fff;
	padding: 8px 30px;
	border-radius: 4px;
	font-size: 14px;
}

/* 响应式适配 */
@media screen and (max-width: 375px) {
	.content-wrapper {
		padding: 20px 15px;
	}
	
	.form-container {
		padding: 25px;
	}
	
	.title-main {
		font-size: 24px;
	}
	
	.title-sub {
		font-size: 14px;
	}
	
	.modal-container {
		width: 95%;
	}
}
</style>