import ratelimit from "../config/upstash.js"

const ratelimter =async (req,res,next)=>{
try {
    const {success} = await ratelimit.limit("my-limit-key");
    if(!success){
        return res.status(429).json({'msg':'Too many requests,try again later!'})
    }
        
    next();
} catch (error) {
    console.log('error in ratelimter',error);
    next(error);
}
};

export default ratelimter;