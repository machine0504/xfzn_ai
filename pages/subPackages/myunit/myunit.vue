<template>
	<view class="content">
		<view class="wrap">
			<uni-group title="个人基本信息展示" v-if="grInfo && grInfo.dwinfo.dwlb == '有房家庭'" mode="card">
				<!-- 基础用法，不包含校验规则 -->
				<uni-forms ref="form">
					<uni-forms-item label="个人类别" label-width="100" v-if="grInfo.grlb">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.grlb" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="个人全称" label-width="100" v-if="grInfo.grqch">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.grqch" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件类别" label-width="100" v-if="grInfo.zjlb">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.zjlb" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件号码" label-width="100" v-if="grInfo.zjhm">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.zjhm" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="联系电话" label-width="100" v-if="grInfo.yddhhm">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.yddhhm" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="个人序号" label-width="100" v-if="grInfo.grxh">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.grxh" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
				</uni-forms>
			</uni-group>
			<uni-group title="单位基本信息展示" v-if="grInfo && grInfo.dwinfo.dwlb != '有房家庭'" mode="card">
				<!-- 基础用法，不包含校验规则 -->
				<uni-forms ref="form">
					<uni-forms-item label="单位全称" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.dwinfo.dwqch" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件类别" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.dwinfo.zjmc" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件号码" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.dwinfo.zjhm" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="单位序号" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="grInfo.dwinfo.dwxh" :inputBorder="false" disabled />
						</view>
					</uni-forms-item>
				</uni-forms>
				<view class="" style="width: 100%;display: flex;justify-content: flex-end;">
					<button type="primary" size="mini" style="color: #fff;" open-type="share">邀请成员</button>
				</view>
			</uni-group>
			<uni-group :title="grInfo.dwinfo.dwlb != '有房家庭'?'单位成员':'家庭成员'" mode="card">
				<uniCollapse accordion @change="sureMember">
					<uniCollapseitem :title="item.grqch + '(' + item.js + ')'" v-for="(item, index) in dwPersonList.gr"
						:key="index">
						<view style="padding: 15px;">
							<text
								style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">个人序号:{{ item.grxh }}</text>
						</view>
						<view style="padding: 15px;">
							<text
								style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">联系电话:{{ item.yddhhm }}</text>
						</view>
					</uniCollapseitem>
				</uniCollapse>
				<view class="" style="width: 100%;display: flex;justify-content: flex-end;" v-if="!disabled&&grInfo && grInfo.dwinfo.dwlb != '有房家庭'">
					<button type="primary" size="mini" style="color: #fff;" @click="setadmin" v-if="grInfo.js=='法定代表人'">角色分配</button>
					<button type="primary" size="mini" style="color: #fff;" @click="detach" v-if="grInfo.js=='法定代表人'">移除成员</button>
					<button type="primary" size="mini" style="color: #fff;" @click="changeFr" v-if="grInfo.js=='法定代表人'">法定代表人变更</button>
				</view>
			</uni-group>
			<uni-group title="单位切换" mode="card">
				<radio-group>
					<label @click="changeDw(item)" class="uni-list-cell uni-list-cell-pd"
						v-for="(item, index) in dwList" :key="index" style="display: flex;">
						<view style="margin-bottom: 16px;">
							<radio color="#4baffe" :value="item.dwqch" :checked="index === current" />
						</view>
						<view>{{ item.dwlb.indexOf('有房家庭') == -1 ?item.dwqch:'个人' }}</view>
					</label>
				</radio-group>
			</uni-group>
		</view>
		<uni-popup ref="popup" background-color="transparent">
			<view class="popup-content-container">
				<view class="pay-type">
					选择角色
				</view>
				<view class="content">
					<view class="type" @click="jsFn(0)">
						<view class="image">
							<image src="../../../static/index/fz.png" mode=""></image>
						</view>
						<view class="name">
							总负责人
						</view>
					</view>
					<view class="type" @click="jsFn(1)">
						<view class="image">
							<image src="../../../static/index/cx.png" mode=""></image>
						</view>
						<view class="name">
							财务负责人
						</view>
					</view>
					<view class="type" @click="jsFn(2)">
						<view class="image">
							<image src="../../../static/index/support.png" mode=""></image>
						</view>
						<view class="name">
							股东
						</view>
					</view>
					<view class="type" @click="jsFn(3)">
						<view class="image">
							<image src="../../../static/index/user.png" mode=""></image>
						</view>
						<view class="name">
							普通成员
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import uniCollapse from '@/uni_modules/uni-collapse/components/uni-collapse/uni-collapse.vue';
	import uniCollapseitem from '@/uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.vue';
	import store from '@/store/index.js';
	export default {
		data() {
			return {
				grInfo: null,
				dwList: [],
				dwPersonList: [],
				current: 0,
				//获取当前登录人的单位下面的所有人
				personcurrPageNo: 1,
				personpageSize: 20,
				personpageTotal: 1,
				//查询当前用户的所有单位
				dwcurrPageNo: 1,
				dwpageSize: 20,
				dwpageTotal: 1,
				yqrdwxh: '', // 邀请人的单位序号
				yqrdwqch: '', //  邀请人的个人序号
				yqrname: '', //邀请人的个名称,
				//
				grxh: '',
				disabled: true,
				jsArr: [{
					text: '总负责人',
					value: 0
				}, {
					text: '财务负责人',
					value: 1
				}, {
					text: '股东',
					value: 2
				}, {
					text: '普通成员',
					value: 3
				}],
			};
		},
		components: {
			uniCollapse,
			uniCollapseitem
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			this.yqrdwxh = this.grInfo.dwinfo.dwxh
			this.yqrdwqch = this.grInfo.dwinfo.dwqch
			this.yqrname = this.grInfo.grqch
			this.dwList = this.grInfo.ssdwlb
			//去重
			const uniqueObjects = (objects, key) => {
			    const map = new Map();
			    return objects.filter(obj => !map.has(obj[key]) && map.set(obj[key], true));
			};
			const uniqueItems = uniqueObjects(this.dwList, 'dwxh');
			this.dwList=uniqueItems
			////获取单位成员列表
			await this.$http.get('/zt/dw/getDwAndAllGr').then(async res => {
				console.log(123, res);
				this.dwPersonList = res;
			})
			//当前单位对应
			this.dwList.map((v, i) => {
				if (v.dwxh === this.grInfo.dwinfo.dwxh) {
					this.current = i;
					return
				}
			});
		},
		methods: {
			changeFr(){
				if(this.grInfo.dwinfo.isrz==1){
					uni.showModal({
						title:'温馨提示',
						content:'已开通分账入驻功能,前先取消后在进行变更!',
						confirmText:'前往',
						success: (res) => {
							if(res.confirm){
								uni.navigateTo({
									url:'/pages/subPackages/grinfo/fzinfo'
								})
							}
						}
					})
				}else{
					uni.showModal({
						title:'温馨提示',
						content:'确变更法定代表人?',
						success: (res) => {
							if(res.confirm){
								this.$http.post('/zt/dw/changeLegalRepresentative',{
									grxh:this.grxh
								}).then(res1=>{
									uni.showModal({
										title:'温馨提示',
										content:'变更成功!',
										showCancel:false,
										confirmText:'知道了',
										success: () => {
											this.$api.getLoginedUserInfo().then(res2 => {
												res2.userinfo.dqdwlb = res2.dwinfo.dwlb
												this.$store.commit('moduleGrInfo/setGrInfo', res2);
												this.disabled=true
												this.$http.get('/zt/dw/getDwAndAllGr').then(res3 => {
													console.log(124, res3);
													this.dwPersonList = res3;
												})
											})
										}
									})
								})
							}
						}
					})
				}
			},
			detach() {
				uni.showModal({
					title: '提示',
					content: '确认移除成员?',
					success: (res) => {
						if (res.confirm) {
							this.$http.post('/organization/management/removeUser', {
									grxh: this.grxh,
									dwxh: this.grInfo.dwinfo.dwxh
								})
								.then(res1 => {
									this.disabled = true;
									// let newarr = [];
									// newarr.push(this.memberData[this.index]);
									// this.memberData = this.memberData.filter(item => {
									// 	let list = newarr.map(v => v.grxh);
									// 	return !list.includes(item.grxh);
									// });
									this.$http.get('/zt/dw/getDwAndAllGr').then(res2 => {
										console.log(124, res2);
										this.dwPersonList = res2;
									})
								});
						}
					}
				})
			},
			jsFn(index) {
				this.$http.post('/zt/dw/editJs', {
					dwxh: this.grInfo.dwinfo.dwxh,
					grxh: this.grxh,
					js: this.jsArr[index].text
				}).then(res => {
					this.$refs.popup.close()
					uni.showToast({
						title: '设置成功',
						icon: 'success',
						duration: 2000,
						success: () => {
							this.disabled=true
							this.$http.get('/zt/dw/getDwAndAllGr').then(res => {
								console.log(124, res);
								this.dwPersonList = res;
							})
						}
					})
				})
			},
			setadmin() {
				this.$refs.popup.open('center')
			},
			sureMember(e) {
				console.log(e)
				console.log(1235)
				if (e != '') {
					console.log(1236)
					let number = Number(e)
					let js = this.dwPersonList.gr[number].js
					let grxh = this.dwPersonList.gr[number].grxh
					if (js != '法定代表人') {
						this.disabled = false
						this.grxh = grxh
					} else {
						this.disabled = true
					}
				} else {
					this.disabled = true
				}
			},
			async onShareAppMessage() {
				return {
					title: `[${this.yqrname}]邀请您加入:${this.yqrdwqch}`,
					path: `/pages/subPackages/myunit/joinunit?dwxh=${this.yqrdwxh}&dwqch=${this.yqrdwqch}`,
					imageUrl: '../../../static/logo.png',
					content: `${this.$com.xcxName()},人人都是创新者`
				}
			},
			async changeDw(item) {
				await this.$http.post('/zt/dw/changeNewDw', item).then(async res => {
					//保存token
					await this.$store.commit('moduleLogin/setToken', res.token);
					await this.$store.commit('moduleLogin/setLogin', true);
					await this.$api.getLoginedUserInfo().then(async res5 => {
						res5.userinfo.dqdwlb = res5.dwinfo.dwlb;
						await this.$store.commit('moduleGrInfo/setGrInfo', res5);
						uni.showToast({
							title: '单位切换成功',
							success() {
								uni.switchTab({
									url: '/pages/mine/mine'
								})
							}
						})
					});
				})
			}
		}
	};
</script>
<style lang="scss" scoped>
	.content {

		// padding: 16px;
		.wrap {
			.item {
				display: flex;
				flex-direction: row;
				flex-wrap: nowrap;
				justify-content: space-around;
				align-items: center;

				.title {
					width: 25%;
				}

				.input {
					width: 75%;
				}
			}
		}
	}

	.popup-content-container {
		width: 92vw;
		height: auto;
		min-width: 300px;
		max-width: 600px;
		margin-top: -3vh;
		overflow: hidden;
		box-sizing: border-box;
		background-color: #f3f3f3;
		border-radius: 4px;
		display: flex;
		flex-direction: column;
		justify-content: flex-start;
		align-items: flex-start;

		.pay-type {
			width: 100%;
			height: 44px;
			line-height: 44px;
			text-align: center;
			font-size: 14px;
		}

		.content {
			width: 100%;
			display: flex;
			justify-content: space-around;
			margin-top: 16px;
			margin-bottom: 16px;
			flex-wrap: wrap;

			.type {
				width: 45%;
				height: 100px;
				border-radius: 5px;
				background-color: #fff;
				display: flex;
				flex-direction: column;
				margin-top: 8px;

				.image {
					margin-top: 16px;
					width: 100%;
					display: flex;
					justify-content: center;

					image {
						width: 40px;
						height: 40px;
					}
				}

				.name {
					margin-top: 16px;
					width: 100%;
					text-align: center;
				}
			}
		}
	}

	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	// .custom-input-wrapper /deep/ input {
	// 	font-size: 16px;
	// 	/* 设置为需要的字体大小 */
	// }
	// .line{
	// 	width: 100%;
	// 	height: 1px;
	// 	background-color: rgb(214, 215, 217);
	// }
</style>