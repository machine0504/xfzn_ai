<template>
	<view class="content">
		<view class="">
			<uni-notice-bar text="请选择需要注册的单位类别!" />
		</view>
		<view class="">
			<radio-group @change="getDwlb">
				<template v-if="company.length>0">
					<view class="tag-view">
						<uni-tag text="企业" type="primary" />
					</view>
					<uni-row :gutter="16">
						<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item,index) in company" :key="index">
							<radio :value="item.dicvalue" :checked="firstValue===item.dicvalue">{{item.dicvalue}}</radio>
						</uni-col>
					</uni-row>
				</template>
				<template v-if="goverment.length>0">
					<view class="tag-view">
						<uni-tag text="政府" type="primary" />
					</view>
					<uni-row :gutter="16">
						<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item,index) in goverment" :key="index">
							<radio :value="item.dicvalue" :checked="firstValue===item.dicvalue">{{item.dicvalue}}</radio>
						</uni-col>
					</uni-row>
				</template>
				<template v-if="customer.length>0">
					<view class="tag-view">
						<uni-tag text="消费者" type="primary" />
					</view>
					<uni-row :gutter="16">
						<uni-col :xs="8" :sm="6" :md="6" :lg="4" v-for="(item,index) in customer" :key="index">
							<radio :value="item.dicvalue" :checked="firstValue===item.dicvalue">{{item.dicvalue}}</radio>
						</uni-col>
					</uni-row>
				</template>
			</radio-group>
		</view>
		<view class="">
			  <company v-if="companyshow" ref="company"></company>
			  <goverment v-else-if="govermentshow" ref="goverment" ></goverment>
		</view>
		<view class=""><button @click="submitDwRegister">提交</button></view>
	</view>
</template>

<script>
import company from "./components/company";
import goverment from "./components/goverment";
export default {
	data() {
		return {
			firstValue:'开发企业',
			dwlbList: [],
			goverment: [],
			govermentshow:false,
			goverment_name: ['住建', '资规', '税务', '大数据', '财政', '发改', '卫计', '编办', '市监', '民政', '教育', '法院', '司法', '人行', '金融'],
			company: [],
			companyshow:true,
			company_name: ['开发企业', '经纪企业', '银行', '保证企业', '担保企业', '拍卖行', '资产管理', '评估企业', '律所', '会计所', '审计所','测绘企业','新媒体'],
			customer: [],
		};
	},
	components:{
		company,
		goverment
	},
	onShow() {
		this.http.get('/user/dict?type=register_dw').then(res => {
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
		});
	},
	methods: {
		submitDwRegister() {
			let formData=this.$refs.company.formData
			formData.dwlb=this.firstValue
			this.http.post('/user/dw/new/register', formData).then(res => {
				uni.showModal({
					title:'提示',
					content:'注册成功',
					showCancel:false,
					success: (res1) => {
						if(res1.confirm){
							uni.navigateBack()
						}
					}
				})
			});
		},
		getDwlb(e){
			console.log(e)
			this.firstValue=e.detail.value
			if(this.company_name.indexOf(this.firstValue)!=-1){
				this.companyshow=true
				this.govermentshow=false
			}else if(this.goverment_name.indexOf(this.firstValue)!=-1){
				this.govermentshow=true
				this.companyshow=false
			}else{
				this.companyshow=true
				this.govermentshow=false
			}
		}
	}
};
</script>

<style lang="scss" scoped>
.content {
	padding: 8px 8px 16px 8px;
	width: 100vw;
	min-height: 100vh;
	background-color: #eeeeee;
}
</style>
