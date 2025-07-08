<template>
	<view class="register-page">
		<view class="bg-pattern"></view>


		<view class="content-wrapper">

			
			<!-- 注册表单 -->
			<view class="form-container">
				<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
					<uni-forms-item name="userName" required>
						<uni-easyinput 
							v-model="baseFormData.userName" 
							placeholder="用户名" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
					
					<uni-forms-item name="passWord" required>
						<uni-easyinput 
							v-model="baseFormData.passWord" 
							placeholder="密码" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
			
			
						<uni-forms-item name="dataToken" required>
							<uni-easyinput 
								v-model="baseFormData.dataToken" 
								placeholder="令牌" 
								class="form-input"
								:placeholderStyle="placeholderStyle"
							/>
						</uni-forms-item>
					
					
					<uni-forms-item name="path" required>
						<uni-easyinput 
							type="password" 
							v-model="baseFormData.path" 
							placeholder="数据地址" 
							class="form-input"
							:placeholderStyle="placeholderStyle"
						/>
					</uni-forms-item>
				</uni-forms>

				<button 
					class="btn-primary submit-btn" 
					type="primary" 
					@click="goRegister"
				>
					三方注册
				</button>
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
	            passWord:"",
				path:"",
				dataToken:"",
				passWord:""
			},
			
		};
	},
	computed: {
	
	},
	onReady() {
		this.$refs.form.setRules({
			dataToken: this.$util.rules({
				label: '令牌',
				rules: ['required', 'minLength:2']
			}),
			path: this.$util.rules({
				label: '数据地址',
				rules: ['required', 'minLength:2']
			}),
			passWord: this.$util.rules({
				label: '密码',
				rules: ['required', 'minLength:2']
			}),
			userName: this.$util.rules({
				label: '个人全称',
				rules: ['required', 'minLength:2']
			}),
			
		});
	},
	onLoad(option){
		
	},
	async onShow() {
	
		
	},
	methods: {
	  goRegister(){
		  this.$com.showLoading()
		  
		  this.validate().then(res=>{
			  if (res) {
				  this.$http.post('/zykj/tyzy/zyxj',{...this.baseFormData}).then(res=>{
					  this.$com.hideLoading()
					  uni.showModal({
					  	title: '提示',
					  	content: '注册成功!',
					  	showCancel: false,
					  	success: () => {
					  		uni.switchTab({
					  			url: '/pages/index/index'
					  		});
					  	}
					  });
				  })
			  }else{
				  this.$com.hideLoading()
			  }
		  })
	  },
	  validate() {
	  	return new Promise((resolve, reject) => {
	  		this.$refs.form
	  			.validate()
	  			.then(() => resolve(true))
	  			.catch(() => resolve(false));
	  	});
	  },
		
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