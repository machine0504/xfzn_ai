<template>
	<view class="content">
		<view class="uni-padding-wrap uni-common-mt">
			<uni-segmented-control :current="current" :values="items" :style-type="styleType"
				:active-color="activeColor" @clickItem="onClickItem" />
		</view>
		<view class="top_txt">
			<uni-list :border="true">
				<!-- 显示圆形头像 -->
				<template v-if="ywList.length > 0">
					<template v-if="type=='个人新建'&&!zt">
						<uni-list-item
							v-for="(item, index) in ywList"
							:key="index"
							:title="item.llywmc"
							:note="'业务编号:' + item.ywbh + '  ' + '注册个人名称:' + item.cjrmc"
							showArrow
							:rightText="'点击审核'"
							showExtraIcon
							:extraIcon="extraIcon"
							:clickable="true"
							@click="clickDetail(item.ywbh, item.ywmcxh)"
						/>
					</template>
					<template v-if="type=='个人新建'&&zt">
						<uni-list-item
							v-for="(item, index) in ywList"
							:key="index"
							:title="item.llywmc"
							:note="'业务编号:' + item.ywbh + '  ' + '注册个人名称:' + item.cjrmc"
							:rightText="'已审核'"
							showExtraIcon
							:extraIcon="extraIcon1"
							:clickable="false"
						/>
					</template>
					<template v-if="type=='单位新建'&&!zt">
						<uni-list-item
							v-for="(item, index) in ywList"
							:key="index"
							:title="item.llywmc"
							:note="'业务编号:' + item.ywbh + '  ' + '注册单位名称:' + item.regist_dw"
							showArrow
							:rightText="'点击详情'"
							showExtraIcon
							:extraIcon="extraIcon2"
							:clickable="true"
							@click="clickDwDetail(item.ywbh, item.ywmcxh)"
						/>
					</template>
					<template  v-if="type=='单位新建'&&zt">
						<uni-list-item
							v-for="(item, index) in ywList"
							:key="index"
							:title="item.llywmc"
							:note="'业务编号:' + item.ywbh + '  ' + '注册单位名称:' + item.regist_dw"
							:rightText="'已审核'"
							showExtraIcon
							:extraIcon="extraIcon3"
							:clickable="false"
						/>
					</template>
				</template>
			</uni-list>
			<uni-load-more :status="status"></uni-load-more>
		<view class="bottom_btn"><uni-data-checkbox selectedColor="#4baffe" @change="getType" mode="button" v-model="radio" :localdata="typelist"></uni-data-checkbox></view>
	</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			status:'more',
			items: ['个人新建', '单位新建'],
			current: 0,
			activeColor: '#4baffe',
			styleType: 'button',
			pageSize: 20,
			pageNum: 1,
			pageTotal: 1,
			zt: 0,
			type: '个人新建',
			typelist: [
				{
					text: '未办结',
					value: 0
				},
				{
					text: '已办结',
					value: 1
				}
			],
			radio: 0,
			ywList: [],
			extraIcon: { color: '#4baffe', size: '22', type: 'personadd' },
			extraIcon1: { color: '#4baffe', size: '22', type: 'auth' },
			extraIcon2: { color: '#4baffe', size: '22', type: 'staff-filled' },
			extraIcon3: { color: '#4baffe', size: '22', type: 'auth-filled' },
		};
	},
	async onReachBottom() {
		if(this.pageNum<this.pageTotal){
			this.status='loading'
			this.pageNum++
			await this.$com.showLoading();
			await this.$http.post('/user/user/todo/list', {
					pageSize: this.pageSize,
					pageNum: this.pageNum,
					zt: this.zt,
					type: this.type
				}).then(async res => {
					await this.$com.hideLoading();
					console.log(res);
					if (res.rows.length > 0) {
						this.ywList = this.ywList.concat(res.rows);
						this.pageTotal = res.pageTotal;
						this.status='more'
					}else{
						this.status='noMore'
					}
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				})
		}else{
			this.status='noMore'
		}
	},
	watch:{
		ywList(nval,oval){
			if(nval.length>0){
				this.status='more'
			}
		}
	},
	async onShow() {
		await this.$com.showLoading();
		await this.$http.post('/user/user/todo/list', {
				pageSize: this.pageSize,
				pageNum: this.pageNum,
				zt: this.zt,
				type: this.type
			}).then(async res => {
				await this.$com.hideLoading();
				console.log(res);
				if (res.rows.length > 0) {
					this.ywList = res.rows;
					this.pageTotal = res.pageTotal;
				}else{
					this.status='noMore'
				}
			}).catch(async err=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			})
	},
	methods: {
		async getType(e) {
			//初始化
			this.pageNum=1
			this.pageTotal=1
			await this.$com.showLoading();
			console.log('e:', e);
			if (e.detail.value == 1) {
				this.zt = 1;
			} else {
				this.zt = 0;
			}
			await this.$http
				.post('/user/user/todo/list', {
					pageSize: this.pageSize,
					pageNum: this.pageNum,
					zt: this.zt,
					type: this.type
				})
				.then(async res => {
					await this.$com.hideLoading();
					console.log(res);
						this.ywList = res.rows;
						this.pageTotal = res.pageTotal;
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				})
		},
		async onClickItem(e){
			//初始化
			this.pageNum=1
			this.pageTotal=1
			console.log(e)
			await this.$com.showLoading();
			if (e.currentIndex == 1) {
				this.type = '单位新建';
			} else {
				this.type = '个人新建';
			}
			await this.$http.post('/user/user/todo/list', {
					pageSize: this.pageSize,
					pageNum: this.pageNum,
					zt: this.zt,
					type: this.type
				}).then(async res => {
					console.log(res);
					await this.$com.hideLoading();
					this.ywList = res.rows;
					this.pageTotal = res.pageTotal;
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				})
		},
		async clickDetail(ywbh, ywmcxh) {
			//初始化
			this.pageNum=1
			this.pageTotal=1
			await this.$com.showLoading();
			await this.$http.post('/submit',{
				ywbh:ywbh,
				xh:ywmcxh
			}).then(async res=>{
				await this.$com.hideLoading();
				await this.$com.showModal('审核成功').then(async ()=>{
					await this.$com.showLoading();
					await this.$http.post('/user/user/todo/list', {
						pageSize: this.pageSize,
						pageNum: this.pageNum,
						zt: this.zt,
						type: this.type
					}).then(async res => {
						await this.$com.hideLoading();
						console.log(res);
						if (res.rows.length > 0) {
							this.ywList = res.rows;
							this.pageTotal = res.pageTotal;
						}
					}).catch(async err=>{
						await this.$com.hideLoading();
						await this.$com.showModal(`${err}`);
					})
				})
			}).catch(async e=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`${e}`);
			})
		},
		clickDwDetail(ywbh, ywmcxh){
			uni.navigateTo({
				url:`/pages/subPackages/sh/dw?ywbh=${ywbh}&ywmcxh=${ywmcxh}`
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.content {
	width: 100vw;
	min-height: 100vh;
	background-color: #f5f5f5;
	.uni-common-mt {
		margin-top: 16px;
	}
	.uni-padding-wrap {
		padding: 0px 30px;
	}
	.top_txt{
		margin-bottom: 60px;
	}
	.bottom_btn {
		width: 100%;
		display: flex;
		justify-content: center;
		position: fixed;
		bottom: 20px;
		z-index: 99;
		background-color: #f5f5f5;
	}
}
</style>
