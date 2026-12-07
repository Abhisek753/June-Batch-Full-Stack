const Book = require("../models/Book");


const createBook=async (req,res)=>{
    try{
      const book=await Book.create(req.body);
        res.status(200).json(book)
    }catch(error){
        res.status(400).josn({message:error.message})
    }
}

const getBooks=async(req,res)=>{
    try{
    //   const books=await Book.find();
        const books=await Book.find().populate("author");
      res.status(200).json(books)
    }catch(error){
        res.status(400).json({message:error.message})
    }
}

module.exports={createBook,getBooks}