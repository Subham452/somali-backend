const messages = require('../models/messageModel.js');
const cloudinary = require('cloudinary');

const allTheLeftSideUsers = async(req, res)=>{
    try{
        // get current user id
        const yourUserId = req.user._id;

        // now get all the user except you
        const mesgUser = await messages.find({_id: {$ne:yourUserId}}).select("-password");

        if(!mesgUser) return res.status(401).json({message:"No user message found"});

        return res.status(200).json({
            message:"Successfully get all the message user",
            status:"success",
            success:true,
            messageUser:mesgUser,
        });
    }
    catch(err){
        res.status(500).json({
            message:err.message,
            status:'error',
            success:false,
        });
    }
}


// message to you friend, chat fuction
const chatWithYourFriend = async(req, res)=>{
try{
  
  // get userToChat or your friend id
  const { id:userToChatId } = req.params;
  const myId = req.user._id;// get my id through protected route

  // get all the messages
  const mesgs = messages.find({
    $or:[
        {senderId:myId, receiverId:userToChatId},
        {senderId:userToChatId, receiverId:myId}
    ]
  });

  res.status(200).json({
    message:`Successfully fetch ${mesgs.length} messages`,
    status:'success',
    success:true,
    messages:mesgs,
  });

}
catch(err){
    res.status(500).json({
        message:err.message,
        status:"error",
        success:false,
    });
}
}

const sendMessage = async(req, res)=>{
    try{
        // get id, image, text from body
        const { text, image } = req.body;

        // get id from params, here receverId is yr frnd
        const { id:receiverId } = req.params;

        //get your id, as a senderId-> you send msg to yr frnd
        const senderId = req.user._id;// get from protected router

        // store the image in this var to upload
        let imageUrl;

        // upload image to cloudinary
        if(image){
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl=uploadResponse.secure_url;
        }

        // store the message-text-image-receiverId-senderId in database
        const msgInfo = await messages.create({
            senderId,// myId
            receiverId,// toChatWith id
            text,// my msg
            image:imageUrl,// if there is no image then this url is empty
        });

        res.status(201).json({
            message:"Successfully send message",
            status:"success",
            success:true,
            messageInfo:msgInfo,
        });

    }
    catch(err){
        res.status(500).json({
            message:err.message,
            status:'error',
            success:false,
        });
    }
}

module.exports = {
    allTheLeftSideUsers,
    chatWithYourFriend,
    sendMessage,
}

