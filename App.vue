<script>
	import initApp from '@/common/appInit.js';
	import openApp from '@/common/openApp.js';
	// #ifdef H5
		openApp() //创建在h5端全局悬浮引导用户下载app的功能
	// #endif
	import checkIsAgree from '@/pages/uni-agree/utils/uni-agree.js';
	//1. 导入统一身份信息管理模块
	import uniIdPageInit from '@/uni_modules/uni-id-pages/init.js';
	//2. 导入uniIm的Utils工具类
	import uniImUtils from '@/uni_modules/uni-im/common/utils.js';
	export default {
		globalData: {
			searchText: '',
			appVersion: {},
			config: {},
			$i18n: {},
			$t: {}
		},
		onLaunch: function() {
			console.log('App Launch')
		    const updateManager = uni.getUpdateManager();
			// 检查更新
			updateManager.onCheckForUpdate((res) => {
			    if (res.hasUpdate) {
			        console.log("有新版本可用");
			    } else {
			        console.log("当前已是最新版本");
			    }
			});
			// 下载更新包成功
			updateManager.onUpdateReady(() => {
			    uni.showModal({
			        title: "更新提示",
			        content: "新版本已经准备好，是否重启应用？",
			        success: (res) => {
			            if (res.confirm) {
			                // 应用新版本并重启
			                updateManager.applyUpdate();
			            }
			        },
			    });
			});
			// 下载更新包失败
			updateManager.onUpdateFailed(() => {
			    uni.showModal({
			        title: "更新失败",
			        content: "新版本下载失败，请检查网络设置并重试",
			        showCancel: false,
			    });
			});
			this.globalData.$i18n = this.$i18n
			this.globalData.$t = str => this.$t(str)
			initApp();
			uniIdPageInit()
			uniImUtils.init();
			
			// #ifdef APP-PLUS
			//checkIsAgree(); APP端暂时先用原生默认生成的。目前，自定义方式启动vue界面时，原生层已经请求了部分权限这并不符合国家的法规
			// #endif

			// #ifdef H5
			// checkIsAgree(); // 默认不开启。目前全球，仅欧盟国家有网页端同意隐私权限的需要。如果需要可以自己去掉注视后生效
			// #endif

			// #ifdef APP-PLUS
			//idfa有需要的用户在应用首次启动时自己获取存储到storage中
			/*var idfa = '';
			var manager = plus.ios.invoke('ASIdentifierManager', 'sharedManager');
			if(plus.ios.invoke(manager, 'isAdvertisingTrackingEnabled')){
				var identifier = plus.ios.invoke(manager, 'advertisingIdentifier');
				idfa = plus.ios.invoke(identifier, 'UUIDString');
				plus.ios.deleteObject(identifier);
			}
			plus.ios.deleteObject(manager);
			console.log('idfa = '+idfa);*/
			// #endif
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
</style>
