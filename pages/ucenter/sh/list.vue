<template>
	<view class="content">
		<view class="top_txt">
			<uni-list :border="true">
				<!-- 显示圆形头像 -->
				<template v-if="ywList.length > 0">
					<uni-list-item
						v-for="(item, index) in ywList"
						:key="index"
						:title="item.llywmc"
						:note="'业务编号:' + item.ywbh + '  ' + '创建人名称:' + item.cjrmc"
						showArrow
						rightText="审核"
						showExtraIcon
						:extraIcon="extraIcon"
						clickable
						@click="clickDetail(item.ywbh, item.ywmcxh)"
					/>
				</template>
			</uni-list>
		</view>
		<view class="popup">
			<!-- 普通弹窗 -->
			<uni-popup ref="popup" background-color="#fff">
				<view class="popup-content">
					<text class="text">{{}}</text>
				</view>
			</uni-popup>
		</view>
		<view class="bottom_btn"><uni-data-checkbox @change="getType" mode="button" v-model="radio" :localdata="typelist"></uni-data-checkbox></view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			pageSize: 20,
			pageNum: 1,
			pageTotal: 1,
			zt: 0,
			type: '单位新建',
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
			extraIcon: { color: '#4cd964', size: '22', type: 'personadd' }
		};
	},
	onShow() {
		this.http
			.post('/user/user/todo/list', {
				pageSize: this.pageSize,
				pageNum: this.pageNum,
				zt: this.zt,
				type: this.type
			})
			.then(res => {
				console.log(res);
				if (res.rows.length > 0) {
					this.ywList = res.rows;
					this.pageTotal = res.pageTotal;
				}
			});
	},
	methods: {
		getType(e) {
			console.log('e:', e);
			if (e.detail.value == 1) {
				this.zt = 1;
			} else {
				this.zt = 0;
			}
			this.http
				.post('/user/user/todo/list', {
					pageSize: this.pageSize,
					pageNum: this.pageNum,
					zt: this.zt,
					type: this.type
				})
				.then(res => {
					console.log(res);
						this.ywList = res.rows;
						this.pageTotal = res.pageTotal;
				});
		},
		clickDetail(ywbh, ywmcxh) {
			// this.$refs.popup.open();
			this.http.post('/submit',{
				ywbh:ywbh,
				xh:ywmcxh
			}).then(res=>{
				uni.showModal({
					title:'提示',
					content:'审核成功',
					showCancel:false,
					success: (res1) => {
						if(res1.confirm){
							this.http
								.post('/user/user/todo/list', {
									pageSize: this.pageSize,
									pageNum: this.pageNum,
									zt: this.zt,
									type: this.type
							}).then(res => {
									console.log(res);
									if (res.rows.length > 0) {
										this.ywList = res.rows;
										this.pageTotal = res.pageTotal;
									}
							});
						}
					}
				})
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
	padding: 16px 8px;
	.popup{
		width: 100%;
		height: auto;
		.popup-content{
			padding:15px;
		}
	}
	.bottom_btn {
		width: 100%;
		display: flex;
		justify-content: center;
		position: fixed;
		bottom: 20px;
	}
}
</style>
