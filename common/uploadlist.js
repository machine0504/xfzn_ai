


	 const unloadlistfn = (filetype,fileMaxLength,url,that)=>{
		 let files = []
		if(filetype=='img'){
			uni.chooseImage({
				sourceType: ['album', 'camera'],//从相册、相机
				count:fileMaxLength,
				success: (chooseImageRes) => {
				   console.log(chooseImageRes)
				   let filList = chooseImageRes.tempFilePaths
				   let fileListBase64 = []
				   filList.forEach(item=>{
					   uni.getFileSystemManager().readFile({
							filePath:item,
							encoding: 'base64',
							success: (base64Res) => {
								fileListBase64.push(base64Res.data)
								if(filList.length == fileListBase64.length){
									base64Http(fileListBase64,url,that)
									files = fileListBase64
									return files
								}
							},
							fail: (err) => {
								uni.showToast({
									title: '转换Base64失败',
									icon: 'none',
									duration: 3000
								})
							},
					   })
				   })
				   
					
			
				}
			});
		}
		if(filetype=='video'){
			
		}
		if(filetype=='sound'){
			
		}
	}
	const base64Http = (filelist,url,that)=>{
		that.$http.post(url)
	}


export default unloadlistfn