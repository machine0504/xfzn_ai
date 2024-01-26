<template>
	<view class="content">
<!-- 		<uni-section title="请选择需要注册的单位类别" type="line"> -->
			<view class="wrap">
				<view class="title">
					请选择需要注册的单位类别
				</view>
				<radio-group @change="getDwlb">
					<template v-if="company.length > 0">
						<view class="tag-view">企业</view>
						<uni-row :gutter="16">
							<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in company" :key="index">
								<view class="" style="margin-bottom: 8px;">
									<radio color="#4baffe" :value="item.dicvalue" :checked="firstValue === item.dicvalue">{{ item.dicvalue }}</radio>
								</view>
							</uni-col>
						</uni-row>
					</template>
					<template v-if="goverment.length > 0">
						<view class="tag-view">政府</view>
						<uni-row :gutter="16">
							<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in goverment" :key="index">
								<view class="" style="margin-bottom: 8px;">
									<radio color="#4baffe" :value="item.dicvalue" :checked="firstValue === item.dicvalue">{{ item.dicvalue }}</radio>
								</view>
							</uni-col>
						</uni-row>
					</template>
					<template v-if="customer.length > 0">
						<view class="tag-view">消费者</view>
						<uni-row :gutter="16">
							<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item, index) in customer" :key="index">
								<view class="" style="margin-bottom: 8px;">
									<radio color="#4baffe" :value="item.dicvalue" :checked="firstValue === item.dicvalue">{{ item.dicvalue }}</radio>
								</view>
							</uni-col>
						</uni-row>
					</template>
				</radio-group>
			</view>
			<view class="">
				<company v-if="companyshow" ref="company"></company>
				<goverment v-else-if="govermentshow" ref="goverment"></goverment>
			</view>
			<view class="btn"><button @click="submitDwRegister" style="background-color: #4baffe;color: #fff;">提交</button></view>
<!-- 		</uni-section> -->
	</view>
</template>

<script>
import company from './components/company';
import goverment from './components/goverment';
export default {
	data() {
		return {
			firstValue: '开发企业',
			dwlbList: [],
			goverment: [],
			govermentshow: false,
			goverment_name: ['住建', '资规', '税务', '大数据', '财政', '发改', '卫计', '编办', '市监', '民政', '教育', '法院', '司法', '人行', '金融'],
			company: [],
			companyshow: true,
			company_name: ['开发企业', '经纪企业', '银行', '保证企业', '担保企业', '拍卖行', '资产管理', '评估企业', '律所', '会计所', '审计所', '测绘企业', '新媒体'],
			customer: [],
		};
	},
	components: {
		company,
		goverment
	},
	async onShow() {
		await this.$com.showLoading();
		await this.$http
			.get('/user/dict?type=register_dw')
			.then(async res => {
				await this.$com.hideLoading();
				console.log(res);
				if (res) {
					this.dwlbList = res;
					this.dwlbList.forEach(v => {
						if (this.goverment_name.indexOf(v.dicvalue) != -1) {
							this.goverment.push(v);
						} else if (this.company_name.indexOf(v.dicvalue) != -1) {
							this.company.push(v);
						} else {
							this.customer.push(v);
						}
					});
				}
			})
			.catch(async err => {
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			});
	},
	methods: {
		async submitDwRegister() {
			let formData = '';
			let companyData = {};
			if (this.companyshow) {
				formData = this.$refs.company.formData;
			} else {
				formData = this.$refs.goverment.formData;
			}
			companyData = {
				lxInfo: {
					lxxxdz: formData.txdz
				},
				fddbrInfo: {
					grqch: formData.fddbrqc,
					zjhm: formData.fddbrzjhm,
					lxdh: formData.fddbrlxdh,
					zjlb: '居民身份证',
					grlb: '法定代表人'
				},
				glyInfo: {
					grqch: formData.fzrqch,
					zjhm: formData.fzrzjhm,
					lxdh: formData.fzrlxdh,
					zjlb: '居民身份证',
					grlb: '单位管理员'
				},
				dwInfo: {
					dwlb: this.firstValue,
					lxdh: formData.dwlxdh,
					dwqch: formData.dwqch,
					zjhm: formData.zjhm,
					zjlb: formData.zjlb,
					zzjgdm: formData.zzjgdm,
					sshy: formData.sshy,
					yyzz: formData.yyzz,
					zzzjhm: formData.qyzzzsh,
					xzqhxh:formData.xzqhxh
				}
			};
			if (this.companyshow) {
				await this.$refs.company.validate().then(async response => {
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

<style lang="scss" scoped>
.content {
	.wrap {
		padding: 8px;
		.title{
			width: 100%;
			height: 32px;
			line-height: 32px;
			text-align: center;
			font-weight: bold;
			font-family: SimSun,"宋体",sans-serif;
			font-size: 18px;
		}
		.tag-view {
			width: 100%;
			height: 32px;
			line-height: 32px;
			text-align: center;
			font-size: 18px;
			font-weight: bold;
			font-family: SimSun,"宋体",sans-serif;
			color: #4baffe;
		}
	}
	.btn{
		padding: 16px;
	}
}
</style>
