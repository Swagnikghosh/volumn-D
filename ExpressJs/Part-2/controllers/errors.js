const path=require('path')
const rootDir=require("../utils/pathUtil")
const pageNotFound=(req,res,next)=>{
    res.sendFile(path.join(rootDir,'views','404.html'))
}

exports.pageNotFound=pageNotFound;