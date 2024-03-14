<template>
	<view class="content">
		<!-- search -->
		<view class="fww-search uni-px-10 sticky" :style="{'--sticky-top':'0px'}">
			<!-- <text class="city" @click="openMap" style="color: #fff;">{{ address }}<text style="font-size: 10px;">▼</text></text> -->
			<view class="view-search" @click="search">
				<uni-search-bar class="fww-search-bar" bgColor="#fff" :radius="100" readonly placeholder="请搜索感兴趣的模型"></uni-search-bar>
			</view>
			<view class="view-scan" @click="scan"><uni-icons type="scan" color="#fff" size="32"></uni-icons></view>
		</view>
			<view class="main" style="padding: 0 12px;">
				<view class="start-btn" @click="goDo">
					<view class="add-bg">
						<uni-icons type="plusempty" color="#000" size="24"></uni-icons>
					</view>
					<view class="" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">创建AI应用</view>
				</view>
				<!-- btnlist -->
<!-- 				<view class="btnlist">
					<button @click="callPhone" class="phone">
						<view class="phone-content">
							<view class="phone-wrap" style="margin-bottom: -30px;"> 
								<uni-icons type="phone-filled" size="36" color="#fff" style="display: block;margin-top: -8px;"></uni-icons>
								<view class="detail" style="margin-top: 8px;">
									<text style="color: #fff;font-size: 14px;display: block;margin-bottom: -15px;">咨询电话</text>
									<text style="color: #fff;font-size: 14px;display: block;">{{phoneNumber}}</text>
								</view>
							</view>
							<view class="title">
								工作时间:09:00-12:00 14:00-18:00
							</view>
						</view>
					</button>
					<button open-type="contact" bindcontact="handleContact" session-from="sessionFrom" class="weixin">
						<view class="phone-content">
							<view class="phone-wrap" style="margin-bottom: -30px;"> 
								<uni-icons type="weixin" size="36" color="#fff" style="display: block;margin-top: -8px;"></uni-icons>
								<view class="detail" style="margin-top: 8px;">
									<text style="color: #fff;font-size: 14px;display: block;margin-bottom: -15px;">微信客服</text>
									<text style="color: #fff;font-size: 14px;display: block;">点击跳转>></text>
								</view>
							</view>
							<view class="title">
								工作时间:09:00-12:00 14:00-18:00
							</view>
						</view>
					</button>
				</view> -->
				<view class="" :class="{ 'goods-tab-fixed': isFixedGoodsTab&&popupShow }">
					<uni-section title="应用市场" type="line" titleFontSize="16px"></uni-section>
					<!-- 标签 -->
					<view class="tag-conetnt">
						<view @click="selectTagFn(index,item)" class="tag-view" v-for="(item,index) in tagList" :key="index" :style="index==0?'':'margin-left: 16px;'">
							<uni-tag :circle="true" :text="item.text" :custom-style="item.select?'background-color: #1e80ff;border-color: #a1c4fd; color: #fff;':''" size="small" />
						</view>
					</view>
					<view class="selectlsit">
						<view class="item" v-for="(item,index) in selectList" :key="index" @click="selectClick(item.text)">
							<view class="cont">{{item.text}}</view>
							<view :class="!popupShow?'select-single':'single'"></view>
						</view>
					</view>
					<view class="sel-content" v-if="!popupShow">
						<view class="" v-for="(item,index) in sel_content" :key="index">
							{{item.text}}
						</view>
					</view>
				</view>
				<view class="ai-model" v-if="aiData.length>1">
<!-- 					<view class="ai-detail" v-for="(item,index) in aiData" :key="index" @click="goUse(item)">
						<view class="text-detail">
							<text style="color: #fff;display: block;margin-bottom: 8px;font-weight: bold;width:100%;">应用名称:{{item.appname}}</text>
							<text style="color: #fff;display: block;font-weight: bold;width:100%;overflow: hidden;line-height: 40rpx;">应用描述:{{item.appdesc}}</text>
						</view>
						<view class="img-detail">
							<image src="../../static/img.svg" mode="" v-if="item.hdmc.indexOf('图片')!=-1" style="width: 50px;height: 50px;"></image>
							<image src="../../static/video.svg" mode="" v-if="item.hdmc.indexOf('视频')!=-1" style="width: 50px;height: 50px;"></image>
							<image src="../../static/text.svg" mode="" v-if="item.hdmc.indexOf('文本')!=-1" style="width: 50px;height: 50px;"></image>
							<image src="../../static/sound.svg" mode="" v-if="item.hdmc.indexOf('声音')!=-1" style="width: 50px;height: 50px;"></image>
						</view>
					</view> -->
					<view class='model-class' v-for="(item,index) in aiData" :key="index">
							<view class='model-class-item'>
								<view class='model-class-item-icon'> 
									<image src="../../static/text.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010120'">
									</image>
									<image src="../../static/img.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010121'">
									</image>
									<image src="../../static/sound.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010122'">
									</image>
									<image src="../../static/video.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.hdbh=='30010123'">
									</image>
								</view>
								<view class='model-class-item-text'>
									<view class='text-title'>{{item.zgmc}}
										<image @click="showinfo(item.zgnr)" src="../../static/wenhao.svg" mode="scaleToFill"
											style="width: 32rpx;height: 32rpx;"></image>
									</view>
									<view class='text-describe'>应用描述:{{item.zgnr}}</view>
								</view>
								<view class='model-class-item-button' @click="goUse(item)">
									<view class='isbuy' v-if="item.isbuy">已购买</view>
									<view class='nobuy' v-else>未购买</view>
									<view class='create-button'>查看详情</view>
								</view>
<!-- 								<view class='model-class-item-button' @click="goUse(item)" v-else>
									<view class='create-button1'>购买应用</view>
								</view> -->
							</view>
							<view class='model-class-border1'></view>
							<view class='model-class-border2'></view>
					</view>
				</view>
				<view class="loadmore" v-if="aiData.length<1">
					<uni-load-more iconType="auto" status="noMore" />
				</view>
<!-- 				<view class="zn-house">
					贺卡制作
				</view> -->
<!-- 				<view class="menu-views">
					<view class="zn-img" @click="makeCard">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/29/2024012900043/1706511108818964.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即制作 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							贺卡生图(缪代旭)
						</view>
					</view>
					<view class="zn-img" @click="makeVideo">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/02/02/2024020200038/1706859197737820.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即成片 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							贺卡成片(李成洪)
						</view>
					</view>
					<view class="zn-img" @click="goDishIdentification">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/31/2024013100073/1706686748061886.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即识别 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							菜品营养(王小天)
						</view>
					</view>
					<view class="zn-img" @click="goCoverQuilt">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/31/2024013100096/1706690569402262.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							盖被子(王小天)
						</view>
					</view>
					<view class="zn-img" @click="goWebCam">
						<image src="https://www.fangwinwin.com.cn/files/prod/2024/02/06/2024020600002/1707185564190980.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							摄像头(盖被子)
						</view>
					</view>
					<view class="zn-img" @click="goMyModel">
						<image src="https://www.fangwinwin.com.cn/files/prod/2024/03/01/2024030100008/1709261992565442.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							模型训练
						</view>
					</view>
				</view> -->
		</view>
		<u-returnTop ref="returnTop" :scrollTop="return_top" class="return-top"></u-returnTop>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="popup-content-title">
					<view style="flex: 1; white-space: nowrap; display: flex; justify-content: center; align-items: center; letter-spacing: 0px">{{ predictionData.modelId }}</view>
				</view>
				<view class="popup-content-content">
					<view class="popup-content-image">
						<image class="img" :src="predictionData.inputData" @click="previewImage(predictionData.inputData)"></image>
					</view>
					<view class="popup-content-result">
						<view class="popup-content-result-t">测试结果</view>
						<view class="popup-content-result-b">{{ predictionData.max_label }}</view>
					</view>
				</view>
				<view class="popup-content-btns">
					<button class="fww-btn-error model-input-btn" style="flex: 1" type="error" @click="closePopupFn">关闭</button>
					<button class="fww-btn-primary model-input-btn" style="flex: 2" type="primary" @click="goUse(predictionData)">再次测试</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>
<script>
import { address } from '../../common/getlocation.js';
import newUploadList from '../../common/newUploadList.js';
const citySelector = requirePlugin('citySelector');
export default {
	data() {
		return {
			grInfo:null,
			phoneNumber:'15209343404',
			address: '北京',
			from:null,
			scrollTop: 0,
			// 是否开启固定
			isFixedGoodsTab: false,
			//是否打开了popup界面
			popupShow:true,
			// 刚进入页面tab与顶部的距离
			goodsTabOffSetTop: 0,
			buyList:[{text:'全部',select:true,type:'1'},{text:'已购买',select:true,type:'2'},{text:'未购买',select:true,type:'3'}],
			tagList:[{text:'全部',select:true,ywxlxh:''},{text:'文本',select:false,ywxlxh:'30010120'},{text:'图片',select:false,ywxlxh:'30010121'},{text:'声音',select:false,ywxlxh:'30010122'},{text:'视频',select:false,ywxlxh:'30010123'}],
			aiData:[],
			pageSize:5,
			pageNum:1,
			ywxlxh:'',
			status:'more',
			predictionData: {
				inputData: '',
				max_label: '',
				modelId: ''
			},
			selectList:[
				{
					text:'购买状态',
					slected:true
				}
			],
			sel_content:[
				{text:'全部',type:1,ywxlxh:''},{text:'已购',type:2,ywxlxh:''},{text:'未购',type:3,ywxlxh:''},
			]
		};
	},
	async onLoad(opt) {
		console.log('首页：',opt)
	},
	onReachBottom() {
		if(this.aiData.length>4){
			this.status='loading'
			this.pageNum++
			this.$http.post('/model/application/queryPublishedAppResult',{
				pageSize:this.pageSize,
				pageNum:this.pageNum,
				ywxlxh:this.ywxlxh
			}).then(res=>{
				if(res.length>0){
					this.status='more'
					this.aiData=this.aiData.concat(res)
					this.$forceUpdate();
				}else{
					this.status='noMore'
				}
			})
		}
	},
	async onReady() {
		await this.$onLaunched
		await this.$http.post('/model/application/queryPublishedAppResult',{
			pageNum:this.pageNum,
			pageSize:this.pageSize,
			ywxlxh:this.ywxlxh
		}).then(res=>{
			console.log(res)
			this.aiData=res
		})
	},
	async onShow() {
		// #ifdef MP-WEIXIN
			// const selectedCity = citySelector.getCity(); // 选择城市后返回城市信息对象，若未选择返回null
			// if(selectedCity){
			// 	this.address=selectedCity.name
			// }
			//登录
			//微信小程序 自动登录
			// await uni.login({
			//   onlyAuthorize:true,
			//   provider: 'weixin', //使用微信登录
			//   success: async(loginRes)=>{
			// 		if(loginRes.errMsg==='login:ok'&&loginRes.code){
			// 			//openid存在则不调用接口
			// 			if(!this.$store.getters['moduleLogin/getOpenid']){
			// 				//根据code获取openid 
			// 				await this.$http.post('/zt/gr/getOpenidByJscode',{code:loginRes.code}).then(async res=>{
			// 					this.$store.commit('moduleLogin/setOpenid',res.openid);
			// 					await this.$com.wxLogin();
			// 					if(this.$store.getters['moduleGrInfo/getGrInfo']){
			// 						this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			// 						// const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
			// 						// uni.navigateTo({
			// 						// 	url:`/pages/subPackages/webview-page/webview-page?url=${url}`
			// 						// })
			// 					}
			// 				})
			// 			}
			// 			// else{
			// 			// 	const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
			// 			// 	uni.navigateTo({
			// 			// 		url:`/pages/subPackages/webview-page/webview-page?url=${url}`
			// 			// 	})
			// 			// }
			// 		}
			//   },
			// 	fail:async()=>{
			// 		await this.$com.hideLoading();
			// 	}
			// });
			// if(this.$store.getters['moduleLogin/getAutoLogin']){
			// 	this.$store.commit('moduleLogin/setAutoLogin',false);
			// 	await this.$com.wxLogin();
			// }
		// #endif
		
	},
	onUnload() {
		// // #ifdef MP-WEIXIN
		// 	// 页面卸载时清空插件数据，防止再次进入页面，getCity返回的是上次的结果
		// 	citySelector.clearCity();
		// // #endif
	},
	async created() {
		// // #ifdef MP-WEIXIN
		// 	await this.getAddress();
		// // #endif
	},
	async mounted() {
		//获取目标元素距离顶部的距离
		// const query = uni.createSelectorQuery().in(this);
		// query.select('.selectlsit').boundingClientRect(data=>{
		// 	  this.goodsTabOffSetTop = data.top;
		// }).exec()
	},
	//监听页面滚动
	onPageScroll(e){
		if (parseInt(e.scrollTop) > this.goodsTabOffSetTop) {
			this.isFixedGoodsTab = true;
		} else {
			this.isFixedGoodsTab = false;
		}
		this.$refs.returnTop.topData(e.scrollTop);
	},
	methods: {
		selectClick(text){
			this.popupShow=!this.popupShow
			this.selectList.forEach(v=>{
				if(v.text==text){
					v.selected=true
				}else{
					v.selected=false
				}
			})
			this.$forceUpdate()
		},
		goDo(){
			uni.navigateTo({ url: `/pages/subPackages/myModel/model`})
		},
		//关闭弹框
		closePopupFn() {
			this.$refs.popup.close();
		},
		//预览图片
		previewImage(imgsrc) {
			if (!imgsrc) {
				return false;
			}
			uni.previewImage({
				urls: [imgsrc]
			});
		},
		showinfo(type) {
			uni.showModal({
				title: '应用描述',
				content: `${type}`,
				showCancel: false,
				confirmText: '我知道啦',
				success: () => {}
			});
		},
		async goUse(item){
			await this.$com.showLoading();
			let imgBase64 = await newUploadList.changeFile('img').then(async (imgBase64) => {
					let postData = {
						_token: this.$store.getters['moduleLogin/getToken'],
						ywbh: item.ywbh,
						ywdyxh: item.hdbh,
						existModelId: item.modelid,
						file_base64: imgBase64[0].filecontent,
						file_extension: imgBase64[0].filetype
					};
					await this.$api.uploadFile4exeModelV2(postData, { noLoad: false }).then(async (r) => {
							await this.$api.prediction({ ywbh: item.ywbh, modelId: item.modelid, filePath: r }, { noLoad: false }).then(async (res) => {
									this.predictionData = res;
									this.predictionData.zgnr = item.modelid;
									this.predictionData.modelid = item.modelid;
									this.predictionData.ywbh = item.ywbh;
									this.predictionData.hdbh = item.hdbh;
									await this.$com.hideLoading();
									this.$refs.popup.open('center');
								}).catch(async (err) => {
									await this.$com.hideLoading();
								});
						}).catch(async (err) => {
							await this.$com.hideLoading();
						});
				}).catch(async (err) => {
					console.log('获取数据错误:', err);
					await this.$com.hideLoading();
				});
		},
		async selectTagFn(index,item){
			this.ywxlxh=item.ywxlxh
			this.pageNum=1
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:this.ywxlxh
			}).then(res=>{
				this.aiData=res
				this.tagList.forEach((v,m)=>{
					if(m==index){
						v.select=true
					}else{
						v.select=false
					}
				})
				this.$forceUpdate()
			})
		},
		makeCard(){
			uni.navigateTo({
			  url: `/pages/subPackages/luckycard/luckycard?ywdyxh=30010280&ywxlxh=30010110`,
			});
		},
		makeVideo(){
			uni.navigateTo({
			  url: `/pages/subPackages/video/video`,
			});
		},
		makeImg(){
			uni.navigateTo({
			  url: "/pages/subPackages/imgupload/imgupload",
			});
		},
		callPhone(){
			uni.makePhoneCall({
				phoneNumber:this.phoneNumber,
				success: () => {
					
				}
			})
		},
		handleContact(e){
			console.log(e.detail.path)
			console.log(e.detail.query)
		},
		imgClick(text){
			console.log(456,this.grInfo)
			if(text=='一体化'){
				//第一步给出提示 选择对应城市 以便进行单点登录
				//第二步 获取用户当前信息
				// let grqch=this.grInfo.grqch
				// let zjhm=this.grInfo.zjhm
				// let zjlb=this.grInfo.zjlb
				// let yddhhm=this.grInfo.yddhhm
				// // let DLSHI=this.address
				// console.log(grqch,zjhm,yddhhm,zjlb)
				// uni.showModal({
				// 	title:'提示',
				// 	content:'即将跳转一体化界面,请注意左上角定位城市是否与您想登录的一体化地址相同,如若不同,请选择对应城市在登录!',
				// 	success: (res) => {
				// 		if(res.confirm){
				const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
				//const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/`);
				console.log(url)
				uni.navigateTo({
					url:`/pages/subPackages/webview-page/webview-page?url=${url}`
				})
				// 		}
				// 	}
				// })
			}else if(text=='房源录入'){
				uni.navigateTo({
					url:'/uni_modules/uni-datetime-picker/pages/releaseHouse/releaseHouse'
				})
			}else if(text=='在售房源'){
				uni.navigateTo({
					url:'/pages/subPackages/searchHouse/searchHouse'
				})
			}
		},
		search() {
			uni.navigateTo({
				url:'/pages/subPackages/search/search'
			})
		},
		scan() {
			// this.$util.scan().then(res => {
			// 	this.$com.showModal(JSON.stringify(res))
			// }).catch(err => {
			// 	this.$com.showModal(JSON.stringify(err))
			// });
			// 允许从相机和相册扫码
			uni.scanCode({
				success:  (res)=> {
					this.$com.showModal('条码类型：' + res.scanType);
					this.$com.showModal('条码内容：' + res.result);
				}
			});
		},
		tabChange(e) {
			console.log(e)
		},
		//获取定位
		// getAddress() {
		// 	address()
		// 	.then(res => {
		// 		this.address = res.result.ad_info.city.split('市')[0];
		// 		this.$store.commit('moduleLogin/setCity',this.address);
		// 	})
		// 	.catch(err => {
		// 		this.address = '北京';
		// 		this.$store.commit('moduleLogin/setCity',this.address);
		// 	});
		// },
		// //打开城市选择器
		// openMap(){
		// 	const key = 'MQ3BZ-V4T64-RO4UG-KLK6U-O75Y6-I2FRI'; // 使用在腾讯位置服务申请的key
		// 	const referer = '喜乐屋'; // 调用插件的app的名称
		// 	const hotCitys = ''; // 用户自定义的的热门城市
		// 	uni.navigateTo({
		// 	  url: `plugin://citySelector/index?key=${key}&referer=${referer}&hotCitys=${hotCitys}`,
		// 	})
		// },
		//goCalculatorFn
		goCalculatorFn(){
			uni.navigateTo({
			  url: `/pages/subPackages/calculator/calculator?type=seller`,
			})
		},
		goModel(){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/model`,
			})
		},
		goDishIdentification(){
			uni.navigateTo({
			  url: `/pages/subPackages/ai-Identification/index?ywdyxh=30010280&ywxlxh=30010113`,
			})
		},
		goCoverQuilt(){
			uni.navigateTo({
			  url: `/pages/subPackages/ai-Identification/index?ywdyxh=30010280&ywxlxh=30010112`,
			})
		},
		goWebCam(){
			uni.navigateTo({
			  url: `/pages/subPackages/webCam/select_device`,
			})
		},
		goMyModel(){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/model`,
			})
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
.view-search {
	flex: 1;
}
.model-class {
		.model-class-item {
			height: auto;
			width: 100%;
			display: flex;
			margin-top: 30rpx;
			.model-class-item-icon {
				height: 90rpx;
				width: 90rpx;
				border-radius: 50%;
				background: #e8f1ff;
				display: flex;
				align-items: center;
				justify-content: center;
			}
			.model-class-item-text {
				width: 450rpx;
				// height: 90rpx;
				box-sizing: border-box;
				padding-top: 12rpx;
				padding-bottom: 12rpx;
				padding-left: 34rpx;
				.text-title {
					color: #060a17;
					font-size: 32rpx;
					font-weight: 500;
					display: flex;
					align-items: center;
					image {
						margin-left: 10rpx;
					}

				}
				.text-describe {
					color: #7a818d;
					font-size: 28rpx;
					overflow:hidden;
					text-overflow:ellipsis;
					white-space:nowrap;
				}
			}

			.model-class-item-button {
				width: 140rpx;
				height: 90rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				.isbuy{
					height: 60rpx;
					width: 138rpx;
					color:#4cd964;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
				}
				.nobuy{
					height: 60rpx;
					width: 138rpx;
					color:#dd524d;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
				}
				.create-button {
					height: 60rpx;
					width: 138rpx;
					background: #1e80ff;
					color: #ffffff;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
					border-radius: 40rpx;
				}
				.create-button1 {
					height: 60rpx;
					width: 138rpx;
					background: #f0ad4e;
					color: #ffffff;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
					border-radius: 40rpx;
				}
			}
		}

		.model-class-border1 {
			height: 1rpx;
			background: #f0f1f3;
			width: 100%;
			margin-top: 30rpx;
		}

		.model-class-border2 {
			height: 1rpx;
			background: #f9f9fa;
			width: 100%;
			margin-bottom: 30rpx;
		}

	}
.fww-search {
	background-color: $primary;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
	.view-scan {
		min-width: 50px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.start-btn{
	margin-top: 16px;
	width: 100%;
	height: 120px;
	border-radius: 16px;
	background: linear-gradient(135deg, #c7e9fb, #a6defa, #80d4f9, #5bc9f8, #4baffe);
	z-index: 99;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	.add-bg{
		background: #fff;
		width: 36px;
		height: 36px;
		border-radius: 6px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.btnlist{
	display: flex;
	justify-content: space-around;
	padding: 16px 0;
	.phone{
		width:45%;
		height: auto;
		border-radius: 16px;
		background-image: url(../../static/mine/phonebg.png);
		background-size: cover;
		.phone-content{
			.phone-wrap{
				display: flex;
				.detail{
					display: flex;
					flex-direction: column;
					align-items: flex-start;
				}
			}
			.title{
				font-size: 8px;
				color: #fff;
				text-align: center;
			}
		}
	}
	.weixin{
		width:45%;
		height: auto;
		border-radius: 16px;
		background-image: url(../../static/mine/weixinbg.png);
		background-size: cover;
		.phone-content{
			.phone-wrap{
				display: flex;
				.detail{
					display: flex;
					flex-direction: column;
					align-items: flex-start;
				}
			}
			.title{
				font-size: 8px;
				color: #fff;
				text-align: center;
			}
		}
	}
}
.tag-conetnt{
	display: flex;
	padding: 0 0 16px 0;
}
.ai-model{
	width: 100%;
	height: auto;
	display: flex;
	justify-content: space-around;
	flex-wrap: wrap;
	.ai-detail{
		padding: 8px;
		width:100%;
		height:80px;
		background: linear-gradient(135deg, #a1c4fd, #c2e9fb);
		border-radius: 12px;
		margin-bottom: 16px;
		display: flex;
		justify-content: space-around;
		flex-wrap: wrap;
		.text-detail{
			// display: flex;
			// justify-content: center;
			// align-items: center;
			width: 80%;
		}
		.img-detail{
			width: 20%;
			display: flex;
			justify-content: center;
			align-items: flex-end;
		}
	}
}
.zn-house{
	padding:16px 0;
	font-family: SimSun,"宋体",sans-serif;
	font-size: 18px;
	font-weight: 600;
}
.menu-views{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	flex-wrap: wrap;
}
.zn-img{
	width: calc(50% - 20px);;
	height: auto;
	position: relative;
	border-radius: 8px;
	margin:5px 10px 10px;
}
.sel-content{
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-wrap: wrap;
}
.selectlsit{
	display: flex;
	justify-content: space-around;
	padding-bottom: 16px;
	.item{
		display: flex;
		align-items: center;
		flex-direction: row;
		justify-content: center;
		.cont{
			font-size: 14px;
			margin-right: 8px;
		}
		.single{
			width: 0px;
			height: 0px;
			border: 6px solid transparent;
			border-top-color: #cccccc;
			margin-top: 8px;
		}
		.select-single{
			width: 0px;
			height: 0px;
			border: 6px solid transparent;
			border-bottom-color: #4baffe !important;
			margin-top: -4px;
		}
	}
}
.goods-tab-fixed{
	position: fixed;
	top: 56px;
	left:12px;
	right: 12px;
	background-color: #ffffff;
	z-index: 999;
	padding-top: 16px;
}
.fww-tabs {
	background-color: #f5f5f5;
	padding-bottom: 10px;
}
.view-item {
	padding: 10px;
	background-color: #fff;
	border-radius: 5px;
	.view-item-img {
		width: 100%;
		height: 180px;
		overflow: hidden;
		border-radius: 2px;
	}
	.view-item-title {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 18px;
		padding: 10px 10px 5px;
		font-weight: 600;
	}
	.view-item-chips {
		display: flex;
		justify-content: flex-start;
		align-items: center;
		flex-wrap: wrap;
		padding: 0 10px;
	}
	.view-item-price {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		padding: 10px;
		.view-item-price-l {
			display: flex;
			justify-content: flex-start;
			align-items: flex-end;
			.fh {
				color: #999;
				font-size: 14px;
				line-height: 16px;
				margin-right: -2px;
			}
			.jg {
				font-size: 26px;
				color: red;
				letter-spacing: -1px;
				font-weight: 500;
				line-height: 26px;
			}
			.dw {
				font-size: 16px;
				line-height: 20px;
				color: red;
				margin-left: 5px;
			}
		}
		.view-item-price-r {
			font-size: 14px;
			color: #999;
		}
	}
	.view-item-des {
		font-size: 14px;
		color: #999;
		text-indent: 15px;
		line-height: 18px;
		border-top: 1px solid #ddd;
		padding: 10px 0 0;
	}
}
.popup-content-container {
	width: 92vw;
	height: 72vh;
	min-width: 300px;
	max-width: 600px;
	margin-top: -5vh;
	overflow: hidden;
	box-sizing: border-box;
	background-color: #fff;
	border-radius: 4px;
	display: flex;
	flex-direction: column;
	justify-content: flex-start;
	align-items: flex-start;
	.popup-content-title {
		width: 100%;
		box-sizing: border-box;
		line-height: 40px;
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	.popup-content-content {
		width: 100%;
		height: 100%;
		overflow: hidden;
		overflow-y: scroll;
		box-sizing: border-box;
		padding: 8px;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		.popup-content-image {
			flex: 1;
			position: relative;
			width: 100%;
			box-sizing: border-box;
			.img {
				width: 100%;
				height: 100%;
				&::after {
					content: '点击查看原图';
					position: absolute;
					right: 0;
					bottom: 0;
					background: rgba(0, 0, 0, 0.5);
					color: #fff;
					padding: 2px 5px;
					font-size: 12px;
					border-radius: 2px;
				}
			}
		}
		.popup-content-result {
			margin-top: 20px;
			min-height: 80px;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: center;
			.popup-content-result-t {
				display: flex;
				justify-content: center;
				align-content: center;
				line-height: 40px;
				font-size: 18px;
				color: #4cd964;
				margin-bottom: 10px;
			}
			.popup-content-result-b {
				display: flex;
				justify-content: center;
				align-content: center;
				line-height: 20px;
			}
		}
	}
	.popup-content-btns {
		width: 100%;
		box-sizing: border-box;
		min-height: 50px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.model-input-btn {
	height: 40px;
	font-size: 16px;
	display: flex;
	justify-content: center;
	align-items: center;
	letter-spacing: 2px;
	width: 100%;
	margin: 0 5px;
}
</style>
