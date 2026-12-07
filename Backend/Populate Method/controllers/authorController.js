const Author = require("../models/Author")


const createAuthor=async (req,res)=>{
    try{
      const author=await Author.create(req.body);
        res.status(200).json(author)
    }catch(error){
        res.status(400).josn({message:error.message})
    }
}

const getAuthors=async(req,res)=>{
    try{
      const authors=await Author.find();
      res.status(200).json(authors)
    }catch(error){
        res.status(400).json({message:error.message})
    }
}

module.exports={createAuthor,getAuthors}