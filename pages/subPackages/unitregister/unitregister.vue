<template>
	<view class="content">
		<!-- 		<uni-section title="请选择需要注册的单位类别" type="line"> -->
		<view class="wrap">
<!-- 			<uni-search-bar @confirm="search" v-model="searchValue"
				 @cancel="cancel" @clear="clear" placeholder="请输入完整单位全称">
			</uni-search-bar> -->
			<!-- 			<view class="title">
				请选择需要注册的单位类别
			</view>
			<radio-group @change="getDwlb">
				<template v-if="company.length > 0">
					<view class="tag-view">企业</view>
					<uni-row :gutter="16">
						<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in company" :key="index">
							<view class="" style="margin-bottom: 8px;">
								<radio color="#4baffe" :value="item.zdz" :checked="firstValue === item.zdz">
									{{ item.zdz }}</radio>
							</view>
						</uni-col>
					</uni-row>
				</template>
				<template v-if="goverment.length > 0">
					<view class="tag-view">政府</view>
					<uni-row :gutter="16">
						<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in goverment" :key="index">
							<view class="" style="margin-bottom: 8px;">
								<radio color="#4baffe" :value="item.zdz" :checked="firstValue === item.zdz">
									{{ item.zdz }}</radio>
							</view>
						</uni-col>
					</uni-row>
				</template> -->
			<!-- 					<template v-if="customer.length > 0">
						<view class="tag-view">消费者</view>
						<uni-row :gutter="16">
							<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in customer" :key="index">
								<view class="" style="margin-bottom: 8px;">
									<radio color="#4baffe" :value="item.zdz" :checked="firstValue === item.zdz">{{ item.zdz }}</radio>
								</view>
							</uni-col>
						</uni-row>
					</template> -->
			<!-- 		</radio-group> -->
		</view>
		<view class="">
			<company v-if="companyshow" ref="company"></company>
			<goverment v-else-if="govermentshow" ref="goverment"></goverment>
		</view>
		<view class="btn"><button @click="submitDwRegister" style="background-color: #4baffe;color: #fff;">提交</button>
		</view>
		<!-- 		</uni-section> -->
	</view>
</template>

<script>
	import company from './components/company';
	import goverment from './components/goverment';
	export default {
		data() {
			return {
				firstValue: '',
				dwlbList: [],
				zjitems: [],
				goverment: [],
				govermentshow: false,
				goverment_name: ['住建/房管', '资规局', '行政审批局', '法院', '牵头单位', '公积金中心', '公证处'],
				company: [],
				companyshow: true,
				company_name: ['开发企业', '经纪企业', '银行', '保证企业', '担保企业', '权籍调查企业', '政策性企业',
					'装修企业', '设计企业', '施工企业', '监理企业', '测绘企业', '物管企业', '勘察企业', '勘测企业', '租赁企业'
				],
				customer: [],
				grInfo: null,
				searchValue: ''
			};
		},
		components: {
			company,
			goverment
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.grqch == this.grInfo.zjhm) {
				uni.showModal({
					title: '提示',
					content: '请先完善个人信息',
					showCancel: false,
					success: (res) => {
						if (res.confirm) {
							uni.navigateTo({
								url: '/pages/subPackages/grinfo/idcard'
							})
						}
					}
				})
			}
			if (this.$store.getters['moduleLogin/getTempSelectList']) {
				this.dwlbList = this.$store.getters['moduleLogin/getTempSelectList'].dwlb;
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
					this.dwlbList = tempSelectList.dwlb
					this.zjitems = tempSelectList.jyzzjmc
				})
			}
			console.log(159, this.dwlbList)
			console.log(160, this.zjitems)
			this.dwlbList.forEach(v => {
				if (this.goverment_name.indexOf(v.zdz) != -1) {
					this.goverment.push(v);
				} else if (this.company_name.indexOf(v.zdz) != -1) {
					this.company.push(v);
				} else {
					this.customer.push(v);
				}
			});
		},
		methods: {
			search(res) {
				uni.showToast({
					title: '搜索：' + res.value,
					icon: 'none'
				})
			},
			input(res) {
				console.log('----input:', res)
			},
			clear(res) {
				uni.showToast({
					title: 'clear事件，清除值为：' + res.value,
					icon: 'none'
				})
			},
			blur(res) {
				uni.showToast({
					title: 'blur事件，输入值为：' + res.value,
					icon: 'none'
				})
			},
			focus(e) {
				uni.showToast({
					title: 'focus事件，输出值为：' + e.value,
					icon: 'none'
				})
			},
			cancel(res) {
				uni.showToast({
					title: '点击取消，输入值为：' + res.value,
					icon: 'none'
				})
			},
			async submitDwRegister() {
				let formData = '';
				let companyData = {};
				if (this.companyshow) {
					formData = this.$refs.company.formData;
				} else {
					formData = this.$refs.goverment.formData;
				}
				await this.$http.post('/iinew/business/getSsywxx', {
					bsllywmc: '单位实名注册新建'
				}).then(async res => {
					formData.dwlb = this.firstValue
					formData.ywbh = res.ywbh
					if (this.companyshow) {
						await this.$refs.company.validate().then(async response => {
							if (response) {
								await this.$http
									.post("/zt/dw/dwxj", formData)
									.then(async (res2) => {
										// await this.share1(res.ywbh, res.dw);
										await this.$http.post(
										"/iinew/workflow/submit", {
											ywbh: res2.ywbh,
											yjnr: '同意',
										}).then(async res3 => {
											await this.$http.post(
												'/zt/dw/changeNewDw',
												res2.dw).then(
											async res4 => {
													//保存token
													await this.$store.commit('moduleLogin/setToken',res4.token);
													await this.$store.commit('moduleLogin/setLogin',true);
													await this.$api.getLoginedUserInfo().then(async res5 => {
															res5.userinfo.dqdwlb =res5.dwinfo.dwlb;
															await this.$store.commit('moduleGrInfo/setGrInfo',res5);
															await this.$http.post('/model/application/saveShareProfitInfo',{}).then(async res6=>{
																await uni.showModal({title: '提示',content: '注册成功!',showCancel: false,
																		success: res7 => {
																			if (res7.confirm) {
																				uni.switchTab({
																					url: '/pages/mine/mine'
																				});
																			}
																		}
																	});
															})
														});
												})
										})
									});
							}
						});
					} else {
						await this.$refs.goverment.validate().then(async response => {
							if (response) {
								await this.$com.showLoading();
								await this.$http
									.post('/user/dw/new/register', companyData)
									.then(async res => {
										await this.$com.hideLoading();
										this.$com.showModal('注册成功').then(() => {
											uni.navigateBack();
										});
									})
									.catch(async err => {
										await this.$com.hideLoading();
										await this.$com.showModal(`${err}`);
									});
							}
						});
					}
				})
				// companyData = {
				// 	lxInfo: {
				// 		lxxxdz: formData.txdz
				// 	},
				// 	fddbrInfo: {
				// 		grqch: formData.fddbrqc,
				// 		zjhm: formData.fddbrzjhm,
				// 		lxdh: formData.fddbrlxdh,
				// 		zjlb: '居民身份证',
				// 		grlb: '法定代表人'
				// 	},
				// 	glyInfo: {
				// 		grqch: formData.fzrqch,
				// 		zjhm: formData.fzrzjhm,
				// 		lxdh: formData.fzrlxdh,
				// 		zjlb: '居民身份证',
				// 		grlb: '单位管理员'
				// 	},
				// 	dwInfo: {
				// 		dwlb: this.firstValue,
				// 		lxdh: formData.dwlxdh,
				// 		dwqch: formData.dwqch,
				// 		zjhm: formData.zjhm,
				// 		zjlb: formData.zjlb,
				// 		zzjgdm: formData.zzjgdm,
				// 		sshy: formData.sshy,
				// 		yyzz: formData.yyzz,
				// 		zzzjhm: formData.qyzzzsh,
				// 		xzqhxh:formData.xzqhxh
				// 	}
				// };
			},
			getDwlb(e) {
				console.log(e);
				this.firstValue = e.detail.value;
				if (this.company_name.indexOf(this.firstValue) != -1) {
					this.companyshow = true;
					this.govermentshow = false;
				} else if (this.goverment_name.indexOf(this.firstValue) != -1) {
					this.govermentshow = true;
					this.companyshow = false;
				} else {
					this.companyshow = true;
					this.govermentshow = false;
				}
			}
		}
	};
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
	.content {
		.wrap {
			padding: 8px;

			.title {
				width: 100%;
				height: 32px;
				line-height: 32px;
				text-align: center;
				font-weight: bold;
				font-family: SimSun, "宋体", sans-serif;
				font-size: 18px;
			}

			.tag-view {
				width: 100%;
				height: 32px;
				line-height: 32px;
				text-align: center;
				font-size: 18px;
				font-weight: bold;
				font-family: SimSun, "宋体", sans-serif;
				color: #4baffe;
			}
		}

		.btn {
			padding: 16px;
		}
	}
</style>