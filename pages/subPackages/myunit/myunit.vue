<template>
	<view class="content">
		<view class="wrap">
			<uni-group title="个人基本信息展示" v-if="grInfo && grInfo.dqdwinfo.dwlb == '有房家庭'" mode="card">
				<view class="item" v-if="grInfo.grlb">
					<view class="title">个人类别:</view>
					<view class="input"><fww-input :value="grInfo.grlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.grqch">
					<view class="title">个人全称:</view>
					<view class="input"><fww-input :value="grInfo.grqch" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.zjlb">
					<view class="title">证件类别:</view>
					<view class="input"><fww-input :value="grInfo.zjlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.zjhm">
					<view class="title">证件号码:</view>
					<view class="input"><fww-input :value="grInfo.zjhm.replace(/^(.{6})(?:\w+)(.{4})$/, '\$1******\$2')" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.lxdh">
					<view class="title">联系电话:</view>
					<view class="input"><fww-input :value="grInfo.lxdh" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.grxh">
					<view class="title">个人序号:</view>
					<view class="input"><fww-input :value="grInfo.grxh" disabled autoHeight type="textarea"></fww-input></view>
				</view>
			</uni-group>
			<uni-group title="单位基本信息展示" v-if="grInfo && grInfo.dqdwinfo.dwlb != '有房家庭'" mode="card">
				<view class="item" v-if="grInfo.dqdwinfo.alldwinfo.dwlb">
					<view class="title">单位类别:</view>
					<view class="input"><fww-input :value="grInfo.dqdwinfo.alldwinfo.dwlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dqdwinfo.alldwinfo.dwqch">
					<view class="title">单位全称:</view>
					<view class="input"><fww-input :value="grInfo.dqdwinfo.alldwinfo.dwqch" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dqdwinfo.alldwinfo.zjlb">
					<view class="title">证件类别:</view>
					<view class="input"><fww-input :value="grInfo.dqdwinfo.alldwinfo.zjlb" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dqdwinfo.alldwinfo.zjhm">
					<view class="title">证件号码:</view>
					<view class="input"><fww-input :value="grInfo.dqdwinfo.alldwinfo.zjhm" disabled autoHeight type="textarea"></fww-input></view>
				</view>
				<view class="item" v-if="grInfo.dqdwinfo.alldwinfo.dwxh">
					<view class="title">单位序号:</view>
					<view class="input"><fww-input :value="grInfo.dqdwinfo.alldwinfo.dwxh" disabled autoHeight type="textarea"></fww-input></view>
				</view>
			</uni-group>
			<uni-group title="家庭成员" mode="card">
				<uniCollapse accordion>
					<uniCollapseitem :title="item.grqch + '(' + item.grdwj + ')'" v-for="(item, index) in dwPersonList" :key="index">
						<view style="padding: 15px;">
							<text style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">个人序号:{{ item.grxh }}</text>
						</view>
						<view style="padding: 15px;">
							<text style="font-size: 14px;color: #666;line-height: 20px;border-bottom: 1px solid #000;">联系电话:{{ item.lxdh }}</text>
						</view>
					</uniCollapseitem>
				</uniCollapse>
			</uni-group>
			<uni-group title="单位切换" mode="card">
				<radio-group @change="radioChange">
					<label class="uni-list-cell uni-list-cell-pd" v-for="(item, index) in dwList" :key="index" style="display: flex;">
						<view style="margin-bottom: 16px;"><radio :value="item.dwqch" :checked="index === current" /></view>
						<view>{{ item.dwlb.indexOf('有房家庭') == -1 ? item.dwlb + '-' : '' }}{{ item.dwqch }}</view>
					</label>
				</radio-group>
			</uni-group>
		</view>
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
			dwpageTotal: 1
		};
	},
	components: {
		uniCollapse,
		uniCollapseitem
	},
	async onShow() {
		await this.$com.showLoading();
		//通过token获取用户信息
		await this.$http
			.post('/user/getUserInfoByToken')
			.then(async res => {
				await this.$com.hideLoading();
				console.log(123, res);
				this.grInfo = res;
			})
			.catch(async err => {
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			});
		await this.$com.showLoading();
		//查询当前用户的所有单位
		await this.$http
			.post('/user/getSsdwlbByGrxhPage', {
				currPageNo: this.dwcurrPageNo,
				pageSize: this.dwpageSize
			})
			.then(async res => {
				await this.$com.hideLoading();
				console.log(res);
				this.dwList = res.rows;
				this.dwpageTotal = res.pageTotal;
				await this.$com.showLoading();
				//获取当前单位信息
				await this.$http
					.get('/user/getDqdwlbByGrxh')
					.then(async res1 => {
						await this.$com.hideLoading();
						console.log(res);
						this.dwList.forEach((v, m) => {
							if (v.dwxh == res1.dwxh) {
								this.current = m;
							}
						});
					})
					.catch(async err1 => {
						await this.$com.hideLoading();
						await this.$com.showModal(`${err1}`);
					});
			})
			.catch(async err => {
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			});
		await this.$com.showLoading();
		//获取当前登录人的单位下面的所有人
		await this.$http
			.post('/user/getCurrentLoggedDwAllPerson', {
				currPageNo: this.personcurrPageNo,
				pageSize: this.personpageSize
			})
			.then(async res => {
				await this.$com.hideLoading();
				console.log(res);
				this.dwPersonList = res.rows;
				this.personpageTotal = res.pageTotal;
			})
			.catch(async err => {
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			});
	},
	methods: {
		async radioChange(evt) {
			console.log(evt.detail.value);
			//查找当前单位的grxh
			let grxh = '';
			this.dwList.forEach(v => {
				if (v.dwqch == evt.detail.value) {
					grxh = v.grxh;
				}
			});
			await this.$com.showLoading();
			this.$http
				.get(`/user/login/changeRoleType?grxh=${grxh}`)
				.then(async res => {
					//获取当前单位信息
					await this.$http
						.get('/user/getDqdwlbByGrxh')
						.then(async res1 => {
							await this.$com.hideLoading();
							res1.dwInfo=res1.alldwinfo
							await store.commit('moduleGrInfo/setGrInfo',{...res1});
							await store.commit('moduleLogin/setLogin',true);
							await uni.navigateBack();
						})
						.catch(async err1 => {
							await this.$com.hideLoading();
							await this.$com.showModal(`${err1}`);
						});
				})
				.catch(async err => {
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				});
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
</style>
