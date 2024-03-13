export default{
	changeFile : (filetype,urlstr,tourl)=>{
		return new Promise((res,rej)=>{
			if(filetype=='img'){
				let filList = []
				try{
					uni.chooseImage({
						sourceType: ['album', 'camera'],//从相册、相机
						count:9,
						success: (chooseImageRes) => {
							let fileUrlList =  chooseImageRes.tempFiles.filter(item=>{
								return item.size<1024*1024*10
							})
							
							
							fileUrlList.forEach(file=>{
							let extensionMatch = file.path.match(/(\.[^.]+)$/); 
							   filList.push({
								   filecontent:file.path,
								   filetype: extensionMatch ? extensionMatch[0].slice(1) : ''
							   })
							})
							
							let base64List = []
							filList.forEach(item=>{
								uni.getFileSystemManager().readFile({
									filePath:item.filecontent,
									encoding: 'base64',
									success: (base64Res) => {
										base64List.push({
											filecontent:base64Res.data,
											filetype:item.filetype
										})
										if(filList.length == base64List.length){
											res(base64List)
										}
									}
								})
							})
							
						},
						fail(e){
							rej(e)
						},
					});
				}catch(e){
					rej(e)
				}
			}
			if(filetype=='sound'){
				console.log(urlstr)
				if(urlstr == 'type=sound'){
					let str = JSON.stringify(tourl)
					console.log(str)
					uni.navigateTo({url:'/pages/subPackages/myModel/soundView?&tourl='+str})
				}else{
					uni.navigateTo({url:'/pages/subPackages/myModel/soundView?'+urlstr})
				}
			
				
			}
		})
	},
	
}



