export default function(err,req,res,next){
    console.err(err)
    res.status(err.status || 500)
    res.json({
        message : err.message
    })
}