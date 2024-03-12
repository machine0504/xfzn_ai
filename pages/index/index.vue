<template>
	<view class="content">
		<!-- search -->
		<view class="fww-search uni-px-10 sticky" :style="{'--sticky-top':'0px'}">
			<text class="city" @click="openMap" style="color: #fff;">{{ address }}<text style="font-size: 10px;">▼</text></text>
			<view class="view-search" @click="search">
				<uni-search-bar class="fww-search-bar" bgColor="#fff" :radius="100" readonly placeholder="请输入感兴趣的模型"></uni-search-bar>
			</view>
			<view class="view-scan" @click="scan"><uni-icons type="scan" color="#fff" size="32"></uni-icons></view>
		</view>
			<!-- banner -->
<!-- 			<view class="swiper-content">
				<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" indicator-active-color="#4baffe">
					<swiper-item>
						<view class="swiper-item">
							<view class="fww-banner"><image style="width: 100%;height: 174px;" lazy-load src="http://113.200.250.16:30003/images2021/08/01/2021080100004/1689690546236817.jpg" mode="scaleToFill"></image></view>
						</view>
					</swiper-item>
					<swiper-item>
						<view class="swiper-item">
							<view class="fww-banner"><image style="width: 100%;height: 174px;" lazy-load src="http://113.200.250.16:30003/images2021/08/01/2021080100004/1689690645961601.jpg" mode="scaleToFill"></image></view>
						</view>
					</swiper-item>
					<swiper-item>
						<view class="swiper-item">
							<view class="fww-banner" @click="goCalculatorFn"><image style="width: 100%;height: 174px;" lazy-load src="http://113.200.250.16:30003/images2021/08/01/2021080100004/1689690655530741.jpg" mode="scaleToFill"></image></view>
						</view>
					</swiper-item>
				</swiper>
			</view> -->
			<view class="main" style="padding: 0 12px;">
				<view class="start-btn" @click="goDo">
					<view class="add-bg">
						<uni-icons type="plusempty" color="#000" size="24"></uni-icons>
					</view>
					<view class="" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">开始创作</view>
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
				<uni-section title="应用市场" type="line" titleFontSize="16px"></uni-section>
				<!-- 标签 -->
				<view class="tag-conetnt">
					<view @click="selectTagFn(index,item)" class="tag-view" v-for="(item,index) in tagList" :key="index" :style="index==0?'':'margin-left: 16px;'">
						<uni-tag :circle="true" :text="item.text" :custom-style="item.select?'background-color: #a1c4fd;border-color: #a1c4fd; color: #fff;':''" size="small" />
					</view>
				</view>
				<view class="ai-model" v-if="aiData.length>1">
					<view class="ai-detail" v-for="(item,index) in aiData" :key="index">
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
				
<!-- 			<view class="" :class="{ 'goods-tab-fixed': isFixedGoodsTab&&popupShow }">
				<view class="selectlsit">
					<view class="item" v-for="(item,index) in selectList" :key="index" @click="selectClick(item.text)">
						<view class="cont">{{item.text}}</view>
						<view class="single"></view>
					</view>
				</view>
			</view>
			<view class="fww-content uni-pb-5">
				<uni-row class="view-items">
					<template v-for="(f,index) in 6">
						<uni-col :xs="24" :sm="12" :md="8" :lg="4" :xl="1" :key="index">
							<view class="view-items uni-pa-3">
								<view class="view-item">
									<view class="view-item-img"><image style="width: 100%;height: 100%;" lazy-load src="https://5b0988e595225.cdn.sohucs.com/images/20200426/a1631bec58404ac0a88607fac478a4e3.jpeg" mode="scaleToFill"></image></view>
									<view class="view-item-title">幸福家园一期3-60{{index+1}}</view>
									<view class="view-item-chips">
										<uni-tag class="uni-ma-1" size="small" :circle="true" text="满两年" type="primary" />
										<uni-tag class="uni-ma-1" size="small" :circle="true" text="近地铁" type="success" />
										<uni-tag class="uni-ma-1" size="small" :circle="true" text="学区房" type="warning" />
										<uni-tag class="uni-ma-1" size="small" :circle="true" text="零首付" type="error" />
									</view>
									<view class="view-item-price">
										<view class="view-item-price-l">
											<text class="fh">￥</text>
											<text class="jg">12500.00</text>
											<text class="dw">元/㎡</text>
										</view>
										<view class="view-item-price-r"><text>110.55㎡</text></view>
									</view>
									<view class="view-item-des">
										<text>该房位于亚运村安慧北里秀园，步行五分钟可至飘亮百货、北辰购物中心。十分钟可至地铁5号线大屯东路站，为小孩教育考虑的家长，该房都是您的理想选择。</text>
									</view>
								</view>
							</view>
						</uni-col>
					</template>
				</uni-row>
			</view> -->
		</view>
		<u-returnTop ref="returnTop" :scrollTop="return_top" class="return-top"></u-returnTop>
		<uni-popup type="top" ref="popup" :mask-click="false">
			<view class="popup-wrap">
				<view class="sellsit">
					<view class="item" v-for="(item,index) in selectArr" :key="index" @click="selectClick(item.text)">
						<view class="cont" :class="item.selected?'select-cont':''">{{item.text}}</view>
						<view :class="item.selected?'select-single':'single'"></view>
					</view>
				</view>
				<view class="content">
					<view class="left">
						<view class="qy" v-for="(item,index) in qy" :key="index" :class="item.selected?'qy-select':''" @click="qyClick(item.text,qy)">
							{{item.text}}
						</view>
					</view>
					<view class="center">
						<scroll-view :scroll-top="scrollTop" scroll-y="true" class="scroll-Y" style="height: 300px;" show>
							<view class="qylist" v-for="(item,index) in qyArr" :key="index" :class="item.selected?'qy-list-select':''" @click="qyClick(item.text,qyArr)">
								{{item.text}}
							</view>
						</scroll-view>
					</view>
					<view class="right">
						<view class="qydetail">
							<view class="qydetail-list">
								不限
							</view>
						</view>
						<view class="sure">
							<uni-icons type="checkmarkempty" size="24" color="#4baffe"></uni-icons>
						</view>
					</view>
				</view>
				<view class="bottom">
					<view class="left">
						<view class="icon">
							<uni-icons type="reload" color="#000" size="24"></uni-icons>
						</view>
						<view class="title">
							重置
						</view>
					</view>
					<view class="right">
						<button class="btn" @click="popupSure">确定</button>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>
<script>
import { address } from '../../common/getlocation.js';
const citySelector = requirePlugin('citySelector');
export default {
	data() {
		return {
			grInfo:null,
			phoneNumber:'15209343404',
			tabsIndex: 0,
			tabs: ['推荐', '二手房', '新房', '租房'],
			address: '北京',
			from:null,
			imgList:[
				{
					src:require('../../static/mine/fyfb.png'),
					text:'房源录入'
				},
				{
					src:require('../../static/mine/fytj.png'),
					text:'房源推荐'
				},
				{
					src:require('../../static/mine/csfy.png'),
					text:'在售房源'
				},
				{
					src:require('../../static/mine/yth.png'),
					text:'一体化'
				}
			],
			selectList:[
				{
					text:'区域'
				},
				{
					text:'价格'
				},
				{
					text:'房型'
				},
				{
					text:'更多'
				},
				{
					text:'排序'
				}
			],
			selectArr:[
				{
					text:'区域'
				},
				{
					text:'价格'
				},
				{
					text:'房型'
				},
				{
					text:'更多'
				},
				{
					text:'排序'
				}
			],
			//区域
			qy:[
				{text:'区域',selected:true},{text:'地铁',selected:false}
			],
			qyArr:[
				{text:'不限',selected:true},
				{text:'锦江',selected:false},
				{text:'金牛',selected:false},
				{text:'武侯',selected:false},
				{text:'成华',selected:false},
				{text:'青羊',selected:false},
				{text:'双流',selected:false},
				{text:'龙泉',selected:false},
				{text:'温江',selected:false},
				{text:'郫都',selected:false},
				{text:'新都',selected:false},
			],
			scrollTop: 0,
			// 是否开启固定
			isFixedGoodsTab: false,
			//是否打开了popup界面
			popupShow:true,
			// 刚进入页面tab与顶部的距离
			goodsTabOffSetTop: 0,
			tagList:[{text:'全部',select:true,ywxlxh:''},{text:'文本',select:false,ywxlxh:'30010120'},{text:'图片',select:false,ywxlxh:'30010121'},{text:'声音',select:false,ywxlxh:'30010122'},{text:'视频',select:false,ywxlxh:'30010123'}],
			aiData:[],
			pageSize:5,
			pageNum:1,
			status:'more',
		};
	},
	async onLoad(opt) {
		console.log('首页：',opt)
	},
	async onShow() {
		await this.$onLaunched
		// #ifdef MP-WEIXIN
			const selectedCity = citySelector.getCity(); // 选择城市后返回城市信息对象，若未选择返回null
			if(selectedCity){
				this.address=selectedCity.name
			}
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize
			}).then(res=>{
				console.log(res)
				this.aiData=res
			})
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
		// #ifdef MP-WEIXIN
			// 页面卸载时清空插件数据，防止再次进入页面，getCity返回的是上次的结果
			citySelector.clearCity();
		// #endif
	},
	async created() {
		// #ifdef MP-WEIXIN
			await this.getAddress();
		// #endif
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
		goDo(){
			uni.redirectTo({ url: `/pages/subPackages/myModel/model`})
		},
		async selectTagFn(index,item){
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:item.ywxlxh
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
		tabClick(text){
			if(text=='利润计算'){
				this.goCalculatorFn()
			}else if(text=='地图找房'){
				uni.navigateTo({
					url:'/pages/subPackages/maphouse/maphouse'
				})
			}else if(text=='常见问题'){
				uni.navigateTo({
				  url: "/pages/subPackages/txim/txim",
				});
			}else if(text=='贺卡制作'){
				uni.navigateTo({
				  url: "/pages/subPackages/luckycard/luckycard",
				});
			}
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
		selectClick(text){
			this.popupShow=false
			this.selectArr.forEach(v=>{
				if(v.text==text){
					v.selected=true
				}else{
					v.selected=false
				}
			})
			this.$forceUpdate()
			this.$refs.popup.open()
		},
		qyClick(text,arr){
			arr.forEach(v=>{
				if(v.text==text){
					v.selected=true
				}else{
					v.selected=false
				}
			})
			this.$forceUpdate()
		},
		popupSure(){
			this.popupShow=true
			this.$refs.popup.close()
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
		getAddress() {
			address()
			.then(res => {
				this.address = res.result.ad_info.city.split('市')[0];
				this.$store.commit('moduleLogin/setCity',this.address);
			})
			.catch(err => {
				this.address = '北京';
				this.$store.commit('moduleLogin/setCity',this.address);
			});
		},
		//打开城市选择器
		openMap(){
			const key = 'MQ3BZ-V4T64-RO4UG-KLK6U-O75Y6-I2FRI'; // 使用在腾讯位置服务申请的key
			const referer = '喜乐屋'; // 调用插件的app的名称
			const hotCitys = ''; // 用户自定义的的热门城市
			uni.navigateTo({
			  url: `plugin://citySelector/index?key=${key}&referer=${referer}&hotCitys=${hotCitys}`,
			})
		},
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
	}
}
.goods-tab-fixed{
	position: fixed;
	top: 56px;
	left:12px;
	right: 12px;
	background-color: #f5f5f5;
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
.popup-wrap{
	background-color: #fff;
	.sellsit{
		display: flex;
		justify-content: space-around;
		padding: 16px 0;
		.item{
			display: flex;
			align-items: center;
			flex-direction: row;
			justify-content: center;
			.cont{
				font-size: 14px;
				margin-right: 8px;
			}
			.select-cont{
				color: #4baffe;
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
	.content{
		display: flex;
		max-height: 400px;
		.left{
			width: 20%;
			background-color: #dddddd;
			padding-top: 16px;
			.qy{
				text-align: center;
				padding: 12px 16px;
			}
			.qy-select{
				background-color: #fff;
				color: #4baffe;
			}
		}
		.center{
			width: 30%;
			background-color: #eeeeee;
			padding-top: 16px;
			padding-bottom: 12px;
			.qylist{
				text-align: center;
				padding: 12px 16px;
			}
			.qy-list-select{
				background-color: #fff;
				color: #4baffe;
			}
		}
		.right{
			width:50%;
			padding-top: 16px;
			display: flex;
			.qydetail{
				width: 70%;
				text-align: center;
				padding: 12px 16px;
				color: #4baffe;
			}
			.sure{
				width: 30%;
				padding: 12px 16px;
			}
		}
	}
	.bottom{
		padding: 12px 16px;
		border-top: 1px solid #cccccc;
		display: flex;
		align-items: center;
		.left{
			width: 15%;
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			.icon{
				margin-bottom: 5px;
			}
			.title{
				font-size: 12px;
			}
		}
		.right{
			width: 85%;
			display: flex;
			justify-content: center;
			align-items: center;
			.btn{
				background-color: #4baffe;
				color: #fff;
				font-size: 16px;
				min-width: 250px;
			}
		}
	}
}
</style>
